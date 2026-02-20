import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Bell, CarFront, Zap, ChevronRight } from 'lucide-react';

const LandingPage: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh' }}>
            <div className="glow-orb orb-1"></div>
            <div className="glow-orb orb-2"></div>

            <nav style={{ padding: '1.5rem 3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', backdropFilter: 'blur(10px)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ background: 'linear-gradient(135deg, var(--primary-accent), var(--secondary-accent))', padding: '0.5rem', borderRadius: 'var(--radius-md)' }}>
                        <CarFront color="white" size={24} />
                    </div>
                    <span style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.025em' }}>FleetGuard</span>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn btn-secondary" onClick={() => navigate('/login')}>Login</button>
                    <button className="btn btn-primary" onClick={() => navigate('/signup')}>Start Free Trial</button>
                </div>
            </nav>

            <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '5rem 2rem', textAlign: 'center' }}>
                <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', maxWidth: '800px', margin: '0 auto' }}>
                    <span className="badge badge-primary">V 2.0 Now Available</span>
                    <h1 style={{ fontSize: '3.5rem', lineHeight: 1.1, margin: '1rem 0' }}>
                        Never miss a <span style={{ color: 'transparent', backgroundClip: 'text', WebkitBackgroundClip: 'text', backgroundImage: 'linear-gradient(to right, var(--primary-accent), var(--secondary-accent))' }}>vehicle compliance</span> deadline again.
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                        Automate tracking, manage documents, and receive proactive email alerts for your entire fleet's registrations, insurance, and permits.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button className="btn btn-primary" style={{ padding: '0.8rem 1.5rem', fontSize: '1.1rem' }} onClick={() => navigate('/signup')}>
                            Get Started for Free <ChevronRight size={20} />
                        </button>
                        <button className="btn btn-secondary" style={{ padding: '0.8rem 1.5rem', fontSize: '1.1rem' }}>
                            View Documentation
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-3 delay-200 animate-fade-in" style={{ gap: '2rem', marginTop: '6rem' }}>
                    {[
                        { icon: <Shield size={32} color="var(--primary-accent)" />, title: 'Strict Compliance', desc: 'Ensure all vehicles are legally compliant with automated tracking and secure document storage.' },
                        { icon: <Bell size={32} color="var(--secondary-accent)" />, title: 'Proactive Alerts', desc: 'Customizable email notifications before documents expire. Set lead times that work for you.' },
                        { icon: <Zap size={32} color="var(--warning)" />, title: 'Multi-Tenant Scale', desc: 'Enterprise-grade architecture with strict data isolation. Grow from 5 to 5,000 vehicles seamlessly.' }
                    ].map((feature, i) => (
                        <div key={i} className="glass-panel" style={{ padding: '2rem', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ background: 'var(--bg-surface)', padding: '1rem', borderRadius: 'var(--radius-md)', width: 'fit-content', border: '1px solid var(--border-color)' }}>
                                {feature.icon}
                            </div>
                            <h3 style={{ fontSize: '1.25rem' }}>{feature.title}</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default LandingPage;
