import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Lock, Mail, Building } from 'lucide-react';

const SuperSignup: React.FC = () => {
    const navigate = useNavigate();
    // In a real app, this would be an API call to check if a super admin already exists
    const [superAdminExists, setSuperAdminExists] = useState(false);

    useEffect(() => {
        // Mocking check: checking local storage to see if super admin was registered
        const exists = localStorage.getItem('mock_super_admin_exists');
        if (exists === 'true') {
            setSuperAdminExists(true);
        }
    }, []);

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate setting super admin exists
        localStorage.setItem('mock_super_admin_exists', 'true');
        // Navigate to super admin dashboard
        navigate('/super-admin/overview');
    };

    if (superAdminExists) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                <div className="glow-orb orb-1" style={{ background: 'var(--danger)' }}></div>
                <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '420px', padding: '2.5rem', textAlign: 'center' }}>
                    <Shield size={48} color="var(--danger)" style={{ margin: '0 auto 1rem' }} />
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Access Denied</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>A Super Admin is already registered for this system. Only one Super Admin is allowed.</p>
                    <button className="btn btn-secondary" style={{ marginTop: '2rem', width: '100%' }} onClick={() => navigate('/')}>
                        Return to Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
            <div className="glow-orb orb-1" style={{ background: 'var(--primary-accent)' }}></div>
            <div className="glow-orb orb-2" style={{ background: 'var(--danger)' }}></div>

            <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '420px', padding: '2.5rem', margin: '2rem 0' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem', gap: '1rem' }}>
                    <div style={{ background: 'linear-gradient(135deg, var(--primary-accent), var(--danger))', padding: '0.75rem', borderRadius: 'var(--radius-md)' }}>
                        <Shield color="white" size={32} />
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <span className="badge badge-primary" style={{ marginBottom: '0.5rem' }}>System Initialization</span>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Super Admin Setup</h2>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Create the master account to manage all tenants.</p>
                    </div>
                </div>

                <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div className="input-group">
                        <label className="input-label">Company / Organization Name</label>
                        <div style={{ position: 'relative' }}>
                            <div style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}><Building size={18} /></div>
                            <input type="text" required className="input-field" style={{ width: '100%', paddingLeft: '2.5rem' }} placeholder="Global Fleet Admin" />
                        </div>
                    </div>

                    <div className="input-group">
                        <label className="input-label">Admin Email</label>
                        <div style={{ position: 'relative' }}>
                            <div style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}><Mail size={18} /></div>
                            <input type="email" required className="input-field" style={{ width: '100%', paddingLeft: '2.5rem' }} placeholder="super@system.com" />
                        </div>
                    </div>

                    <div className="input-group">
                        <label className="input-label">Password</label>
                        <div style={{ position: 'relative' }}>
                            <div style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}><Lock size={18} /></div>
                            <input type="password" required className="input-field" style={{ width: '100%', paddingLeft: '2.5rem' }} placeholder="••••••••" />
                        </div>
                    </div>

                    <div className="input-group">
                        <label className="input-label">Confirm Password</label>
                        <div style={{ position: 'relative' }}>
                            <div style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}><Lock size={18} /></div>
                            <input type="password" required className="input-field" style={{ width: '100%', paddingLeft: '2.5rem' }} placeholder="••••••••" />
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem', width: '100%' }}>
                        Initialize Super Admin
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    Standard user? <Link to="/signup" style={{ color: 'var(--primary-accent)', fontWeight: 600 }}>Sign up as tenant</Link>
                </p>
            </div>
        </div>
    );
};

export default SuperSignup;
