'use client';

import { ProtectedRoute } from '../components/AuthContext';
import Sidebar from '../components/Sidebar';

export default function DashboardLayout({ children }) {
    return (
        <ProtectedRoute>
            <div className="dashboard-layout">
                <Sidebar />
                <div className="dashboard-main">
                    {children}
                </div>
            </div>
        </ProtectedRoute>
    );
}
