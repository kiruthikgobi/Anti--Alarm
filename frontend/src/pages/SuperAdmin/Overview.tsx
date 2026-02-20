import React from 'react';
import { Building, Users, CreditCard, Activity } from 'lucide-react';

const SuperAdminOverview: React.FC = () => {
    return (
        <div>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>Super Admin Dashboard</h1>
                <p style={{ color: 'var(--text-secondary)' }}>System metrics and multi-tenant overview</p>
            </div>

            <div className="grid grid-cols-4" style={{ gap: '1.5rem', marginBottom: '2.5rem' }}>
                {[
                    { title: 'Total Companies', value: '142', icon: <Building size={24} color="var(--primary-accent)" /> },
                    { title: 'Total Users', value: '389', icon: <Users size={24} color="var(--secondary-accent)" /> },
                    { title: 'Pro Subscriptions', value: '64', icon: <CreditCard size={24} color="var(--warning)" /> },
                    { title: 'System Health', value: '100%', icon: <Activity size={24} color="var(--success)" /> }
                ].map((stat, i) => (
                    <div key={i} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500 }}>{stat.title}</span>
                            <div style={{ padding: '0.5rem', backgroundColor: 'var(--bg-surface)', borderRadius: 'var(--radius-md)' }}>
                                {stat.icon}
                            </div>
                        </div>
                        <span style={{ fontSize: '2rem', fontWeight: 700 }}>{stat.value}</span>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-2" style={{ gap: '2rem' }}>
                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Recent Registrations</h3>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Company</th>
                                <th>Plan</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ fontWeight: 600 }}>Acme Corp</td>
                                <td><span className="badge badge-pro">PRO</span></td>
                                <td style={{ color: 'var(--text-secondary)' }}>Today, 09:41 AM</td>
                            </tr>
                            <tr>
                                <td style={{ fontWeight: 600 }}>Globex Inc</td>
                                <td><span className="badge badge-secondary" style={{ backgroundColor: 'var(--bg-elevated)' }}>FREE</span></td>
                                <td style={{ color: 'var(--text-secondary)' }}>Yesterday, 14:22 PM</td>
                            </tr>
                            <tr>
                                <td style={{ fontWeight: 600 }}>Initech</td>
                                <td><span className="badge badge-secondary" style={{ backgroundColor: 'var(--bg-elevated)' }}>FREE</span></td>
                                <td style={{ color: 'var(--text-secondary)' }}>Oct 24, 2023</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Subscription Distribution</h3>
                    {/* Simple mock chart visualization */}
                    <div style={{ display: 'flex', height: '200px', alignItems: 'flex-end', gap: '2rem', justifyContent: 'center', paddingBottom: '2rem', borderBottom: '1px solid var(--border-color)' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', width: '80px' }}>
                            <div style={{ width: '100%', height: '140px', backgroundColor: 'var(--bg-elevated)', borderRadius: 'var(--radius-sm) var(--radius-sm) 0 0', position: 'relative' }}>
                                <div style={{ position: 'absolute', top: '-25px', width: '100%', textAlign: 'center', fontWeight: 'bold' }}>78</div>
                            </div>
                            <span style={{ fontSize: '0.875rem' }}>Free</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', width: '80px' }}>
                            <div style={{ width: '100%', height: '100px', background: 'linear-gradient(180deg, var(--warning), rgba(245, 158, 11, 0.4))', borderRadius: 'var(--radius-sm) var(--radius-sm) 0 0', position: 'relative' }}>
                                <div style={{ position: 'absolute', top: '-25px', width: '100%', textAlign: 'center', fontWeight: 'bold' }}>64</div>
                            </div>
                            <span style={{ fontSize: '0.875rem' }}>Pro</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SuperAdminOverview;
