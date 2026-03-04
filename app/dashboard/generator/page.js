'use client';

import { useState, useEffect, useRef } from 'react';

const LOADING_MESSAGES = [
    "Uploading your file...",
    "Extracting structured data...",
    "Aggregating data fields...",
    "AI is analyzing patterns...",
    "Generating chart prompts...",
    "Creating professional charts...",
    "Uploading charts to Google Drive...",
    "Preparing your email report...",
    "Almost done — finalizing insights!"
];

const WEBHOOK_URL = "https://bk4488462.app.n8n.cloud/webhook/f324902f-80fc-4aa8-a25d-6759a73d655";

export default function UploadAnalyzePage() {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [loadingMsg, setLoadingMsg] = useState('');
    const [result, setResult] = useState(null);
    const [copied, setCopied] = useState(false);
    const [error, setError] = useState('');
    const [dragOver, setDragOver] = useState(false);
    const intervalRef = useRef(null);
    const startTimeRef = useRef(null);

    useEffect(() => {
        if (loading) {
            let i = 0;
            setLoadingMsg(LOADING_MESSAGES[0]);
            intervalRef.current = setInterval(() => {
                i = (i + 1) % LOADING_MESSAGES.length;
                setLoadingMsg(LOADING_MESSAGES[i]);
            }, 8000);
        } else {
            clearInterval(intervalRef.current);
        }
        return () => clearInterval(intervalRef.current);
    }, [loading]);

    const handleFileChange = (e) => {
        const selected = e.target.files[0];
        if (selected) setFile(selected);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        const dropped = e.dataTransfer.files[0];
        if (dropped) setFile(dropped);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) return;

        setLoading(true);
        setResult(null);
        setError('');
        setCopied(false);
        startTimeRef.current = Date.now();

        try {
            const formData = new FormData();
            formData.append('file', file);

            const res = await fetch(WEBHOOK_URL, {
                method: "POST",
                body: formData,
            });

            const text = await res.text();
            let analysisData = null;

            try {
                const json = JSON.parse(text);
                analysisData = {
                    insights: json.content?.parts?.[0]?.text || json.output || json.text || json.message || text,
                    charts: json.charts || [],
                };
            } catch {
                analysisData = { insights: text, charts: [] };
            }

            if (!analysisData.insights || analysisData.insights.trim().length < 20) {
                setError("The analysis could not be completed. Please try again with a different file.");
            } else {
                setResult(analysisData);
                const elapsed = Math.round((Date.now() - startTimeRef.current) / 1000);
                const saved = JSON.parse(localStorage.getItem('dataforge_analyses') || '[]');
                saved.unshift({
                    fileName: file.name,
                    insights: analysisData.insights,
                    charts: analysisData.charts,
                    analysisTime: elapsed,
                    date: new Date().toLocaleDateString('en-US', {
                        year: 'numeric', month: 'short', day: 'numeric'
                    }),
                });
                localStorage.setItem('dataforge_analyses', JSON.stringify(saved));
            }
        } catch (err) {
            setError("Error analyzing file: " + err.message);
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = () => {
        if (result?.insights) {
            navigator.clipboard.writeText(result.insights).then(() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            });
        }
    };

    const formatFileSize = (bytes) => {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / 1048576).toFixed(1) + ' MB';
    };

    return (
        <div className="dash-content">
            <div className="dash-top-bar">
                <div>
                    <h1 className="dash-page-title">Upload & Analyze</h1>
                    <p className="dash-page-subtitle">Upload a CSV or Excel file and let AI generate insights and charts</p>
                </div>
            </div>

            <div className="glass-card generator-card" style={{ maxWidth: '100%' }}>
                <form onSubmit={handleSubmit}>
                    {/* Upload Zone */}
                    <div
                        className={`upload-zone ${dragOver ? 'drag-over' : ''}`}
                        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                        onDragLeave={() => setDragOver(false)}
                        onDrop={handleDrop}
                    >
                        <input
                            type="file"
                            accept=".csv,.xlsx,.xls,.json"
                            onChange={handleFileChange}
                        />
                        <span className="upload-icon">📁</span>
                        <h3>Drag & drop your file here</h3>
                        <p>or click to browse — CSV, Excel, JSON supported</p>
                    </div>

                    {file && (
                        <div className="file-selected">
                            <span>📄</span>
                            <span className="file-name">{file.name}</span>
                            <span className="file-size">{formatFileSize(file.size)}</span>
                            <button
                                type="button"
                                className="btn btn-ghost"
                                style={{ padding: '4px 12px', fontSize: '13px' }}
                                onClick={() => setFile(null)}
                            >
                                ✕
                            </button>
                        </div>
                    )}

                    <div style={{ marginTop: '20px', textAlign: 'center' }}>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={loading || !file}
                            style={{
                                opacity: loading || !file ? 0.6 : 1,
                                padding: '14px 40px',
                                fontSize: '16px'
                            }}
                        >
                            {loading ? 'Analyzing...' : 'Analyze Data →'}
                        </button>
                    </div>
                </form>

                <p style={{ fontSize: '13px', color: 'var(--text-muted)', textAlign: 'center', marginTop: '16px' }}>
                    This may take 1–3 minutes. AI will analyze, generate charts, and send a report 📊
                </p>

                {loading && (
                    <div className="loading-indicator">
                        <div className="spinner"></div>
                        <p className="loading-text">{loadingMsg}</p>
                    </div>
                )}

                {error && (
                    <div className="auth-error" style={{ marginTop: '24px' }}>
                        <span>❌</span> {error}
                    </div>
                )}

                {result && (
                    <>
                        {/* Executive Insights */}
                        <div className="analysis-result">
                            <h3>🧠 Executive Insights</h3>
                            <button
                                className="copy-btn"
                                onClick={copyToClipboard}
                                style={{ position: 'relative', float: 'right', marginTop: '-40px' }}
                            >
                                {copied ? '✓ Copied!' : '📋 Copy'}
                            </button>
                            <div className="analysis-text">
                                {result.insights}
                            </div>
                        </div>

                        {/* Charts */}
                        {result.charts && result.charts.length > 0 && (
                            <div style={{ marginTop: '24px' }}>
                                <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px' }}>
                                    📊 Generated Charts
                                </h3>
                                <div className="charts-grid">
                                    {result.charts.map((chart, i) => (
                                        <div key={i} className="chart-card">
                                            <img src={chart.url || chart} alt={`Chart ${i + 1}`} />
                                            <div className="chart-caption">Chart {i + 1}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
