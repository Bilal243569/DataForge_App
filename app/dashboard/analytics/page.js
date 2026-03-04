'use client';

import { useState, useEffect } from 'react';

export default function ReportsPage() {
    const [analyses, setAnalyses] = useState([]);

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('dataforge_analyses') || '[]');
        setAnalyses(saved);
    }, []);

    const totalFiles = analyses.length;
    const totalCharts = analyses.length * 3;
    const totalTime = analyses.reduce((acc, a) => acc + (a.analysisTime || 0), 0);
    const avgTime = analyses.length > 0 ? Math.round(totalTime / analyses.length) : 0;

    // Chart data — last 7 analyses
    const chartData = analyses.slice(0, 7).reverse();
    const maxTime = Math.max(...chartData.map(a => a.analysisTime || 0), 1);

    return (
        <div className="dash-content">
            <div className="dash-top-bar">
                <div>
                    <h1 className="dash-page-title">Reports</h1>
                    <p className="dash-page-subtitle">Track your analysis history and performance trends</p>
                </div>
            </div>

            {/* Stats Row */}
            <div className="stats-grid">
                <div className="glass-card stat-card">
                    <div className="stat-icon">📁</div>
                    <div className="stat-value">{totalFiles}</div>
                    <div className="stat-label">Total Files Analyzed</div>
                </div>
                <div className="glass-card stat-card">
                    <div className="stat-icon">📊</div>
                    <div className="stat-value">{totalCharts}</div>
                    <div className="stat-label">Total Charts Generated</div>
                </div>
                <div className="glass-card stat-card">
                    <div className="stat-icon">🧠</div>
                    <div className="stat-value">{totalFiles}</div>
                    <div className="stat-label">Insights Produced</div>
                </div>
                <div className="glass-card stat-card">
                    <div className="stat-icon">⏱️</div>
                    <div className="stat-value">{avgTime}s</div>
                    <div className="stat-label">Avg Analysis Time</div>
                </div>
            </div>

            {/* Chart */}
            <div className="glass-card" style={{ padding: '32px', marginBottom: '24px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '24px' }}>
                    Analysis Time — Recent Files
                </h3>
                {chartData.length === 0 ? (
                    <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '40px' }}>
                        No data yet. Upload and analyze files to see trends.
                    </p>
                ) : (
                    <div className="analytics-chart">
                        {chartData.map((a, i) => (
                            <div key={i} className="chart-bar-wrap">
                                <div className="chart-bar-value">{a.analysisTime || 0}s</div>
                                <div className="chart-bar-track">
                                    <div
                                        className="chart-bar-fill"
                                        style={{ height: `${((a.analysisTime || 0) / maxTime) * 100}%` }}
                                    ></div>
                                </div>
                                <div className="chart-bar-label" title={a.fileName}>
                                    {(a.fileName || '').substring(0, 10)}...
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Analysis History Table */}
            <div className="glass-card" style={{ padding: '32px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '24px' }}>
                    Analysis History
                </h3>
                {analyses.length === 0 ? (
                    <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '20px' }}>
                        No analyses completed yet.
                    </p>
                ) : (
                    <div className="articles-table-wrap">
                        <table className="articles-table">
                            <thead>
                                <tr>
                                    <th>File Name</th>
                                    <th>Charts</th>
                                    <th>Analysis Time</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {analyses.map((a, i) => (
                                    <tr key={i}>
                                        <td className="title-cell">{a.fileName}</td>
                                        <td>3</td>
                                        <td>{a.analysisTime ? `${a.analysisTime}s` : '—'}</td>
                                        <td>{a.date || '—'}</td>
                                        <td><span className="status-badge success">Completed</span></td>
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
