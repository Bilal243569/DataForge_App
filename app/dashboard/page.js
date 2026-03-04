'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function DashboardHome() {
    const [analyses, setAnalyses] = useState([]);
    const [stats, setStats] = useState({ total: 0, charts: 0, insights: 0, avgTime: '0s' });

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('dataforge_analyses') || '[]');
        setAnalyses(saved);

        const totalCharts = saved.length * 3;
        const avgTime = saved.length > 0
            ? Math.round(saved.reduce((acc, a) => acc + (a.analysisTime || 0), 0) / saved.length)
            : 0;

        setStats({
            total: saved.length,
            charts: totalCharts,
            insights: saved.length,
            avgTime: avgTime > 60 ? `${Math.round(avgTime / 60)}m ${avgTime % 60}s` : `${avgTime}s`,
        });
    }, []);

    const deleteAnalysis = (index) => {
        const updated = analyses.filter((_, i) => i !== index);
        localStorage.setItem('dataforge_analyses', JSON.stringify(updated));
        setAnalyses(updated);
    };

    return (
        <div className="dash-content">
            <div className="dash-top-bar">
                <div>
                    <h1 className="dash-page-title">Dashboard</h1>
                    <p className="dash-page-subtitle">Overview of your data analysis performance</p>
                </div>
                <Link href="/dashboard/generator" className="btn btn-primary">
                    + New Analysis
                </Link>
            </div>

            {/* Stats */}
            <div className="stats-grid">
                <div className="glass-card stat-card">
                    <div className="stat-icon">📁</div>
                    <div className="stat-value">{stats.total}</div>
                    <div className="stat-label">Files Analyzed</div>
                </div>
                <div className="glass-card stat-card">
                    <div className="stat-icon">🧠</div>
                    <div className="stat-value">{stats.insights}</div>
                    <div className="stat-label">Insights Generated</div>
                </div>
                <div className="glass-card stat-card">
                    <div className="stat-icon">📊</div>
                    <div className="stat-value">{stats.charts}</div>
                    <div className="stat-label">Charts Created</div>
                </div>
                <div className="glass-card stat-card">
                    <div className="stat-icon">⏱️</div>
                    <div className="stat-value">{stats.avgTime}</div>
                    <div className="stat-label">Avg Analysis Time</div>
                </div>
            </div>

            {/* Recent Analyses */}
            <div className="articles-section">
                <h2>Recent Analyses</h2>
                {analyses.length === 0 ? (
                    <div className="glass-card empty-state">
                        <div className="empty-icon">📊</div>
                        <h3>No analyses yet</h3>
                        <p>Upload your first data file to see insights here.</p>
                        <Link href="/dashboard/generator" className="btn btn-primary">
                            Upload & Analyze Your First File
                        </Link>
                    </div>
                ) : (
                    <div className="glass-card articles-table-wrap">
                        <table className="articles-table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>File Name</th>
                                    <th>Charts</th>
                                    <th>Time</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {analyses.map((analysis, index) => (
                                    <tr key={index}>
                                        <td>{index + 1}</td>
                                        <td className="title-cell">{analysis.fileName}</td>
                                        <td>3</td>
                                        <td>{analysis.analysisTime ? `${analysis.analysisTime}s` : '—'}</td>
                                        <td>{analysis.date || '—'}</td>
                                        <td>
                                            <span className="status-badge success">Completed</span>
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', gap: '8px' }}>
                                                <button
                                                    className="btn btn-ghost"
                                                    style={{ padding: '4px 12px', fontSize: '13px' }}
                                                    onClick={() => {
                                                        navigator.clipboard.writeText(analysis.insights);
                                                    }}
                                                >
                                                    Copy
                                                </button>
                                                <button
                                                    className="btn btn-ghost"
                                                    style={{ padding: '4px 12px', fontSize: '13px', color: '#ef4444' }}
                                                    onClick={() => deleteAnalysis(index)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
