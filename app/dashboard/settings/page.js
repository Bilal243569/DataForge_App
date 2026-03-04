'use client';

import { useAuth } from '../../components/AuthContext';

export default function SettingsPage() {
    const { user } = useAuth();

    return (
        <div className="dash-content">
            <div className="dash-top-bar">
                <div>
                    <h1 className="dash-page-title">Settings</h1>
                    <p className="dash-page-subtitle">Manage your account and preferences</p>
                </div>
            </div>

            {/* Profile */}
            <div className="glass-card" style={{ padding: '32px', marginBottom: '24px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '24px' }}>Profile</h3>
                <div className="settings-grid">
                    <div className="settings-field">
                        <label>Full Name</label>
                        <input type="text" value={user?.name || ''} readOnly className="settings-input" />
                    </div>
                    <div className="settings-field">
                        <label>Email</label>
                        <input type="email" value={user?.email || ''} readOnly className="settings-input" />
                    </div>
                </div>
            </div>

            {/* API Config */}
            <div className="glass-card" style={{ padding: '32px', marginBottom: '24px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '24px' }}>API Configuration</h3>
                <div className="settings-grid">
                    <div className="settings-field">
                        <label>Webhook URL</label>
                        <input
                            type="text"
                            value="https://bk4488462.app.n8n.cloud/webhook/f324902f-..."
                            readOnly
                            className="settings-input"
                        />
                    </div>
                    <div className="settings-field">
                        <label>AI Model</label>
                        <input type="text" value="Gemini 2.5 Flash" readOnly className="settings-input" />
                    </div>
                </div>
            </div>

            {/* Preferences */}
            <div className="glass-card" style={{ padding: '32px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '24px' }}>Preferences</h3>
                <div className="settings-toggle-row">
                    <div>
                        <strong>Upload to Google Drive</strong>
                        <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginTop: '4px' }}>Auto-save generated charts to your Google Drive</p>
                    </div>
                    <div className="toggle-switch active">
                        <div className="toggle-knob"></div>
                    </div>
                </div>
                <div className="settings-toggle-row">
                    <div>
                        <strong>Email Report</strong>
                        <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginTop: '4px' }}>Receive analysis insights and chart links via email</p>
                    </div>
                    <div className="toggle-switch active">
                        <div className="toggle-knob"></div>
                    </div>
                </div>
                <div className="settings-toggle-row">
                    <div>
                        <strong>Chart Image Generation</strong>
                        <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginTop: '4px' }}>Generate 3 professional charts for each analysis</p>
                    </div>
                    <div className="toggle-switch active">
                        <div className="toggle-knob"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
