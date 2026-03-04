'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../components/AuthContext';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const { login, user } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (user) router.push('/dashboard');
    }, [user, router]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Please fill in all fields');
            return;
        }

        const result = login(email, password);
        if (result.success) {
            router.push('/dashboard');
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-left">
                    <div className="auth-decoration">
                        <div className="auth-glow"></div>
                        <div className="auth-graphic">
                            <div className="auth-graphic-ring"></div>
                            <div className="auth-graphic-ring ring2"></div>
                            <div className="auth-graphic-ring ring3"></div>
                            <div className="auth-graphic-icon">📊</div>
                        </div>
                        <h2>Welcome to<br /><span className="text-gradient">DataForge.AI</span></h2>
                        <p>Transform your spreadsheets into executive insights, professional charts, and automated reports with AI.</p>
                        <div className="auth-features-mini">
                            <div className="auth-feature-mini">
                                <span>✦</span> AI Data Analysis
                            </div>
                            <div className="auth-feature-mini">
                                <span>✦</span> Auto Chart Generation
                            </div>
                            <div className="auth-feature-mini">
                                <span>✦</span> Email Reports
                            </div>
                        </div>
                    </div>
                </div>

                <div className="auth-right">
                    <div className="auth-form-wrap">
                        <Link href="/" className="navbar-logo" style={{ justifyContent: 'center', marginBottom: '32px' }}>
                            <div className="logo-icon">D</div>
                            <span>DataForge<span className="text-accent">.</span>AI</span>
                        </Link>

                        <h1 className="auth-title">Sign in to your account</h1>
                        <p className="auth-subtitle">Enter your credentials to access the dashboard</p>

                        <form onSubmit={handleSubmit} className="auth-form">
                            {error && (
                                <div className="auth-error">
                                    <span>⚠️</span> {error}
                                </div>
                            )}

                            <div className="auth-field">
                                <label htmlFor="email">Email address</label>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    autoComplete="email"
                                />
                            </div>

                            <div className="auth-field">
                                <label htmlFor="password">Password</label>
                                <div className="password-wrap">
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        autoComplete="current-password"
                                    />
                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? '🙈' : '👁️'}
                                    </button>
                                </div>
                            </div>

                            <button type="submit" className="btn btn-primary auth-submit">
                                Sign In →
                            </button>
                        </form>

                        <p className="auth-footer-text">
                            Don't have an account? <Link href="/login" className="text-accent">Contact us</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
