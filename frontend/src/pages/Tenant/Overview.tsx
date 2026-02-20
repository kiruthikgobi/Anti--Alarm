import React from 'react';
import { CarFront, AlertTriangle, FileCheck, CalendarDays, Zap } from 'lucide-react';

const TenantOverview: React.FC = () => {
    const stats = [
        { title: 'Total Vehicles', value: '42', icon: <CarFront size={24} color="var(--primary-accent)" /> },
        { title: 'Expiring Soon', value: '7', icon: <AlertTriangle size={24} color="var(--warning)" /> },
        { title: 'Expired', value: '2', icon: <AlertTriangle size={24} color="var(--danger)" /> },
        { title: 'Active Documents', value: '118', icon: <FileCheck size={24} color="var(--success)" /> }
    ];

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>Dashboard Overview</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Logistics Corp. Fleet Management</p>
                </div>
                <button className="btn btn-primary"><Zap size={18} /> Run Quick Scan</button>
            </div>

            <div className="grid grid-cols-4" style={{ gap: '1.5rem', marginBottom: '2.5rem' }}>
                {stats.map((stat, i) => (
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

            <div className="grid md:grid-cols-2" style={{ gap: '2rem' }}>
                {/* Recent Alerts */}
                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.25rem' }}>Recent Alerts</h3>
                        <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>View All</button>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {[
                            { id: 'V-1002', doc: 'Registration', days: 3, severity: 'danger' },
                            { id: 'V-2005', doc: 'Insurance', days: 12, severity: 'warning' },
                            { id: 'V-1090', doc: 'Permit Renewal', days: 15, severity: 'warning' }
                        ].map((alert, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', backgroundColor: 'var(--bg-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ backgroundColor: alert.severity === 'danger' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)', padding: '0.5rem', borderRadius: 'var(--radius-md)' }}>
                                        <CalendarDays size={20} color={alert.severity === 'danger' ? 'var(--danger)' : 'var(--warning)'} />
                                    </div>
                                    <div>
                                        <h4 style={{ fontWeight: 600 }}>{alert.id}</h4>
                                        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{alert.doc}</p>
                                    </div>
                                </div>
                                <span className={`badge badge-${alert.severity}`}>Expiring in {alert.days} days</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Quick Actions</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <button className="btn btn-secondary" style={{ padding: '1rem', justifyContent: 'flex-start' }}><CarFront size={18} /> Add New Vehicle</button>
                        <button className="btn btn-secondary" style={{ padding: '1rem', justifyContent: 'flex-start' }}><FileCheck size={18} /> Upload Compliance Document</button>
                        <button className="btn btn-secondary" style={{ padding: '1rem', justifyContent: 'flex-start' }}><Bell size={18} /> Configure Alert Preferences</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TenantOverview;
