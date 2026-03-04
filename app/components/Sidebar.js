'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from './AuthContext';

export default function Sidebar() {
    const pathname = usePathname();
    const { user, logout } = useAuth();
    const [collapsed, setCollapsed] = useState(false);

    const links = [
        { href: '/dashboard', label: 'Dashboard', icon: '📊' },
        { href: '/dashboard/generator', label: 'Upload & Analyze', icon: '📁' },
        { href: '/dashboard/analytics', label: 'Reports', icon: '📈' },
        { href: '/dashboard/settings', label: 'Settings', icon: '⚙️' },
    ];

    return (
        <>
            <div className={`sidebar-overlay ${!collapsed ? '' : 'hidden'}`} onClick={() => setCollapsed(true)}></div>

            <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
                <div className="sidebar-header">
                    <Link href="/" className="sidebar-logo">
                        <div className="logo-icon">D</div>
                        {!collapsed && <span>DataForge<span className="text-accent">.</span>AI</span>}
                    </Link>
                    <button className="sidebar-toggle" onClick={() => setCollapsed(!collapsed)}>
                        {collapsed ? '→' : '←'}
                    </button>
                </div>

                <nav className="sidebar-nav">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`sidebar-link ${pathname === link.href ? 'active' : ''}`}
                        >
                            <span className="sidebar-icon">{link.icon}</span>
                            {!collapsed && <span className="sidebar-label">{link.label}</span>}
                        </Link>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <div className="sidebar-user">
                        <div className="sidebar-avatar">{user?.avatar || 'U'}</div>
                        {!collapsed && (
                            <div className="sidebar-user-info">
                                <span className="sidebar-user-name">{user?.name || 'User'}</span>
                                <span className="sidebar-user-email">{user?.email || ''}</span>
                            </div>
                        )}
                    </div>
                    <button
                        className={`sidebar-logout ${collapsed ? 'collapsed' : ''}`}
                        onClick={logout}
                        title="Logout"
                    >
                        {collapsed ? '🚪' : 'Logout'}
                    </button>
                </div>
            </aside>

            <button className="sidebar-mobile-toggle" onClick={() => setCollapsed(!collapsed)}>
                ☰
            </button>
        </>
    );
}
