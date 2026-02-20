import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, Building } from 'lucide-react';

const Signup: React.FC = () => {
    const navigate = useNavigate();

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        navigate('/dashboard/overview'); // Explicit navigation to prevent blank screen
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
            <div className="glow-orb orb-1" style={{ background: 'var(--secondary-accent)' }}></div>
            <div className="glow-orb orb-2" style={{ background: 'var(--primary-accent)' }}></div>

            <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '420px', padding: '2.5rem', margin: '2rem 0' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem', gap: '1rem' }}>
                    <div style={{ background: 'linear-gradient(135deg, var(--primary-accent), var(--secondary-accent))', padding: '0.75rem', borderRadius: 'var(--radius-md)' }}>
                        <Building color="white" size={32} />
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Tenant Sign Up</h2>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Start your 14-day free trial on the PRO plan.</p>
                    </div>
                </div>

                <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div className="input-group">
                        <label className="input-label">Company Name</label>
                        <div style={{ position: 'relative' }}>
                            <div style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}><Building size={18} /></div>
                            <input type="text" required className="input-field" style={{ width: '100%', paddingLeft: '2.5rem' }} placeholder="Acme Logistics Inc." />
                        </div>
                    </div>

                    <div className="input-group">
                        <label className="input-label">Work Email</label>
                        <div style={{ position: 'relative' }}>
                            <div style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}><Mail size={18} /></div>
                            <input type="email" required className="input-field" style={{ width: '100%', paddingLeft: '2.5rem' }} placeholder="admin@acme.com" />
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
                        Create Account
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--primary-accent)', fontWeight: 600 }}>Sign in here</Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
