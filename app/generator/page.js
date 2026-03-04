'use client';

import { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const LOADING_MESSAGES = [
    "The AI is thinking...",
    "Scanning and comparing the web...",
    "Searching for the best keywords...",
    "Writing the article outline...",
    "Crafting your SEO article...",
    "Almost done — polishing the content!"
];

const WEBHOOK_URL = "https://bk243569.app.n8n.cloud/webhook-test/seo-agent";

export default function Generator() {
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [loadingMsg, setLoadingMsg] = useState('');
    const [result, setResult] = useState('');
    const [copied, setCopied] = useState(false);
    const [error, setError] = useState('');
    const intervalRef = useRef(null);
    const startTimeRef = useRef(null);

    // Rotate loading messages
    useEffect(() => {
        if (loading) {
            let i = 0;
            setLoadingMsg(LOADING_MESSAGES[0]);
            intervalRef.current = setInterval(() => {
                i = (i + 1) % LOADING_MESSAGES.length;
                setLoadingMsg(LOADING_MESSAGES[i]);
            }, 10000);
        } else {
            clearInterval(intervalRef.current);
        }
        return () => clearInterval(intervalRef.current);
    }, [loading]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const input = query.trim();
        if (!input) return;

        setLoading(true);
        setResult('');
        setError('');
        setCopied(false);
        startTimeRef.current = Date.now();

        try {
            const res = await fetch(WEBHOOK_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ chatInput: input }),
            });

            const text = await res.text();

            // Smart parsing — extract article from JSON if needed
            let article = text;
            try {
                const json = JSON.parse(text);
                article = json.output || json.text || json.article || json.message || text;
            } catch {
                // Plain text response — use as-is
            }

            if (!article || article.trim().length < 20) {
                setError("The provided title doesn't seem appropriate. Please rephrase your request.");
            } else {
                setResult(article);

                // Save to localStorage for dashboard
                const elapsed = Math.round((Date.now() - startTimeRef.current) / 1000);
                const wordCount = article.split(/\s+/).length;
                const saved = JSON.parse(localStorage.getItem('seo_articles') || '[]');
                saved.unshift({
                    title: input,
                    content: article,
                    wordCount,
                    generationTime: elapsed,
                    date: new Date().toLocaleDateString('en-US', {
                        year: 'numeric', month: 'short', day: 'numeric'
                    }),
                });
                localStorage.setItem('seo_articles', JSON.stringify(saved));
            }
        } catch (err) {
            setError("Error generating article: " + err.message);
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(result).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    return (
        <div className="generator-page">
            <div className="container">
                <div className="generator-header">
                    <span className="section-label">✦ AI Generator</span>
                    <h1>Generate Your SEO Article</h1>
                    <p>Enter your topic below and let AI create a fully optimized article for you.</p>
                </div>

                <div className="glass-card generator-card">
                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <input
                                type="text"
                                placeholder="Ex: Best CRM for Small Businesses 2025"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                disabled={loading}
                            />
                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={loading || !query.trim()}
                                style={{ opacity: loading || !query.trim() ? 0.6 : 1 }}
                            >
                                {loading ? 'Generating...' : 'Generate →'}
                            </button>
                        </div>
                    </form>

                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', textAlign: 'center' }}>
                        This may take 1–2 minutes. Please be patient 🕒
                    </p>

                    {/* Loading */}
                    {loading && (
                        <div className="loading-indicator">
                            <div className="spinner"></div>
                            <p className="loading-text">{loadingMsg}</p>
                        </div>
                    )}

                    {/* Error */}
                    {error && (
                        <div style={{
                            marginTop: '24px',
                            padding: '16px 20px',
                            background: 'rgba(239, 68, 68, 0.1)',
                            border: '1px solid rgba(239, 68, 68, 0.2)',
                            borderRadius: 'var(--radius-md)',
                            color: '#ef4444',
                            fontSize: '14px',
                        }}>
                            ❌ {error}
                        </div>
                    )}

                    {/* Result — Rendered Markdown */}
                    {result && (
                        <div className="result-area">
                            <button className="copy-btn" onClick={copyToClipboard}>
                                {copied ? '✓ Copied!' : '📋 Copy'}
                            </button>
                            <div className="result-content article-markdown">
                                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                    {result}
                                </ReactMarkdown>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
