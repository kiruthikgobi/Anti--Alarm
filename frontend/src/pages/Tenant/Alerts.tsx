import React from 'react';
import { Bell, Clock, Settings, Users } from 'lucide-react';

const Alerts: React.FC = () => {
    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>Schedules & Alerts</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Configure automated notifications for expiring documents</p>
                </div>
                <button className="btn btn-primary"><Bell size={18} /> New Alert Rule</button>
            </div>

            <div className="grid md:grid-cols-2" style={{ gap: '2rem' }}>
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                        <div style={{ background: 'var(--bg-surface)', padding: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                            <Settings size={20} color="var(--primary-accent)" />
                        </div>
                        <h3 style={{ fontSize: '1.25rem' }}>Global Alert Settings</h3>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
                            <div>
                                <p style={{ fontWeight: 600 }}>Daily Automated Emails</p>
                                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Send a daily digest of all expiring documents</p>
                            </div>
                            <div style={{ width: '48px', height: '24px', backgroundColor: 'var(--primary-accent)', borderRadius: '9999px', position: 'relative', cursor: 'pointer' }}>
                                <div style={{ position: 'absolute', top: '2px', right: '2px', width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%' }}></div>
                            </div>
                        </div>

                        <div className="input-group">
                            <label className="input-label">Default Warning Period (Days Before Expiry)</label>
                            <div style={{ position: 'relative' }}>
                                <Clock size={16} style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                <input type="number" className="input-field" defaultValue="30" style={{ width: '100%', paddingLeft: '2.5rem' }} />
                            </div>
                        </div>

                        <div className="input-group">
                            <label className="input-label">Critical Warning Period (Days Before Expiry)</label>
                            <div style={{ position: 'relative' }}>
                                <Bell size={16} style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--danger)' }} />
                                <input type="number" className="input-field" defaultValue="7" style={{ width: '100%', paddingLeft: '2.5rem', borderColor: 'var(--danger)' }} />
                            </div>
                        </div>

                        <button className="btn btn-secondary">Save Settings</button>
                    </div>
                </div>

                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                        <div style={{ background: 'var(--bg-surface)', padding: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                            <Users size={20} color="var(--secondary-accent)" />
                        </div>
                        <h3 style={{ fontSize: '1.25rem' }}>Alert Recipients</h3>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>These users will receive document expiry notifications based on your schedule.</p>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)' }}>
                            <div>
                                <p style={{ fontWeight: 600 }}>admin@acme.com</p>
                                <span className="badge badge-primary" style={{ marginTop: '0.25rem' }}>Owner</span>
                            </div>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Cannot be removed</p>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)' }}>
                            <div>
                                <p style={{ fontWeight: 600 }}>fleet_manager@acme.com</p>
                                <span className="badge badge-secondary" style={{ marginTop: '0.25rem', backgroundColor: 'var(--bg-elevated)' }}>Tenant User</span>
                            </div>
                            <button className="btn btn-danger" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }}>Remove</button>
                        </div>

                        <div className="input-group" style={{ marginTop: '1rem' }}>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <input type="email" placeholder="Add external email recipient" className="input-field" style={{ flex: 1 }} />
                                <button className="btn btn-secondary">Add</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Alerts;
