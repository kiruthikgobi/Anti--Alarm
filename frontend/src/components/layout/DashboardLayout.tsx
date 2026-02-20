import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopNav from './TopNav';

interface DashboardLayoutProps {
    role: 'super_admin' | 'tenant';
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ role }) => {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-base)' }}>
            <Sidebar role={role} />
            <div style={{ marginLeft: '260px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <TopNav />
                <main className="animate-fade-in" style={{ flex: 1, padding: '2rem 3rem', overflowY: 'auto' }}>
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
