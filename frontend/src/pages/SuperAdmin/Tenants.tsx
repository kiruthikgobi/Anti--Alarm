import React from 'react';
import { Search, Filter, Shield, Ban, Eye, MoreVertical } from 'lucide-react';

const SuperAdminTenants: React.FC = () => {
    const mockTenants = [
        { id: '1', name: 'Acme Logistics', email: 'admin@acme.com', users: 3, plan: 'PRO', status: 'Active', joined: 'Oct 24, 2023' },
        { id: '2', name: 'Globex Transports', email: 'owner@globex.net', users: 1, plan: 'FREE', status: 'Active', joined: 'Nov 02, 2023' },
        { id: '3', name: 'Initech Delivery', email: 'admin@initech.com', users: 2, plan: 'FREE', status: 'Suspended', joined: 'Aug 15, 2023' }
    ];

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>Tenant Management</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>View and manage all registered companies</p>
                </div>
            </div>

            <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                    <div style={{ position: 'relative', flex: 1 }}>
                        <Search size={18} style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input type="text" placeholder="Search by company name or admin email..." className="input-field" style={{ width: '100%', paddingLeft: '2.5rem' }} />
                    </div>
                    <button className="btn btn-secondary"><Filter size={18} /> Filters</button>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Company Name</th>
                                <th>Admin Contact</th>
                                <th>Tenant Users</th>
                                <th>Subscription Plan</th>
                                <th>Status</th>
                                <th>Joined</th>
                                <th style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockTenants.map(t => (
                                <tr key={t.id}>
                                    <td style={{ fontWeight: 600 }}>{t.name}</td>
                                    <td style={{ color: 'var(--text-secondary)' }}>{t.email}</td>
                                    <td>
                                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                                            <Shield size={14} color="var(--primary-accent)" />
                                            {t.users}
                                        </span>
                                    </td>
                                    <td>
                                        {t.plan === 'PRO' ? (
                                            <span className="badge badge-pro">PRO</span>
                                        ) : (
                                            <span className="badge badge-secondary" style={{ backgroundColor: 'var(--bg-elevated)' }}>FREE</span>
                                        )}
                                    </td>
                                    <td>
                                        <span className={`badge badge-${t.status === 'Active' ? 'success' : 'danger'}`}>
                                            {t.status}
                                        </span>
                                    </td>
                                    <td style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{t.joined}</td>
                                    <td style={{ textAlign: 'right' }}>
                                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                            <button className="btn btn-secondary" style={{ padding: '0.5rem' }} title="View details"><Eye size={16} /></button>
                                            {t.status === 'Active' ? (
                                                <button className="btn btn-warning" style={{ padding: '0.5rem', backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)', border: '1px solid rgba(245, 158, 11, 0.2)' }} title="Suspend Tenant"><Ban size={16} /></button>
                                            ) : (
                                                <button className="btn btn-success" style={{ padding: '0.5rem', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', border: '1px solid rgba(16, 185, 129, 0.2)' }} title="Activate Tenant"><Shield size={16} /></button>
                                            )}
                                            <button className="btn btn-secondary" style={{ padding: '0.5rem' }}><MoreVertical size={16} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default SuperAdminTenants;
