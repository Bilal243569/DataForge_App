'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const AuthContext = createContext(null);

const VALID_EMAIL = 'bilalkhan@gmail.com';
const VALID_PASSWORD = '1234567';

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const saved = localStorage.getItem('dataforge_user');
        if (saved) {
            setUser(JSON.parse(saved));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        if (email === VALID_EMAIL && password === VALID_PASSWORD) {
            const userData = { email, name: 'Bilal Khan', avatar: 'BK' };
            setUser(userData);
            localStorage.setItem('dataforge_user', JSON.stringify(userData));
            return { success: true };
        }
        return { success: false, message: 'Wrong email or password' };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('dataforge_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
}

export function ProtectedRoute({ children }) {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        }
    }, [user, loading, router]);

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <div className="spinner"></div>
            </div>
        );
    }

    if (!user) return null;

    return children;
}
