import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CarFront, Bell, CreditCard, Users, ShieldAlert, FileText, Settings, LogOut } from 'lucide-react';

interface SidebarProps {
    role: 'super_admin' | 'tenant';
}

const Sidebar: React.FC<SidebarProps> = ({ role }) => {
    const tenantLinks = [
        { to: '/dashboard/overview', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
        { to: '/dashboard/inventory', icon: <CarFront size={20} />, label: 'Fleet Inventory' },
        { to: '/dashboard/alerts', icon: <Bell size={20} />, label: 'Schedules & Alerts' },
        { to: '/dashboard/subscription', icon: <CreditCard size={20} />, label: 'Subscription' },
    ];

    const superAdminLinks = [
        { to: '/super-admin/overview', icon: <LayoutDashboard size={20} />, label: 'Overview' },
        { to: '/super-admin/tenants', icon: <Users size={20} />, label: 'Tenant Management' },
    ];

    const links = role === 'super_admin' ? superAdminLinks : tenantLinks;

    return (
        <div style={{
            width: '260px',
            height: '100vh',
            backgroundColor: 'var(--bg-elevated)',
            borderRight: '1px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            position: 'fixed',
            left: 0,
            top: 0,
            zIndex: 50
        }}>
            <div style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
                <div style={{ background: 'linear-gradient(135deg, var(--primary-accent), var(--secondary-accent))', padding: '0.4rem', borderRadius: 'var(--radius-md)' }}>
                    <CarFront color="white" size={24} />
                </div>
                <div>
                    <span style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.025em', display: 'block' }}>FleetGuard</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
                        {role === 'super_admin' ? 'Super Admin' : 'Tenant Portal'}
                    </span>
                </div>
            </div>

            <div style={{ flex: 1, padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {links.map((link) => (
                    <NavLink
                        key={link.to}
                        to={link.to}
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            padding: '0.75rem 1rem',
                            borderRadius: 'var(--radius-md)',
                            color: isActive ? 'var(--primary-accent)' : 'var(--text-secondary)',
                            backgroundColor: isActive ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                            fontWeight: isActive ? 600 : 500,
                            textDecoration: 'none',
                            transition: 'all var(--transition-fast)'
                        })}
                    >
                        {link.icon}
                        {link.label}
                    </NavLink>
                ))}
            </div>

            <div style={{ padding: '1rem', borderTop: '1px solid var(--border-color)' }}>
                <button className="btn" style={{ width: '100%', justifyContent: 'flex-start', color: 'var(--text-secondary)', backgroundColor: 'transparent' }}>
                    <Settings size={20} /> Settings
                </button>
                <button className="btn" style={{ width: '100%', justifyContent: 'flex-start', color: 'var(--danger)', backgroundColor: 'transparent', marginTop: '0.5rem' }}>
                    <LogOut size={20} /> Sign Out
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
