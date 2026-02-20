import React from 'react';
import { CreditCard, Check, Zap } from 'lucide-react';

const Subscription: React.FC = () => {
    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>Subscription & Billing</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Manage your plan and usage limits</p>
                </div>
            </div>

            <div className="glass-panel" style={{ padding: '2rem', marginBottom: '3rem', backgroundColor: 'rgba(99, 102, 241, 0.05)', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <span className="badge badge-primary" style={{ marginBottom: '1rem' }}>Current Plan</span>
                        <h2 style={{ fontSize: '2rem' }}>FREE Plan</h2>
                        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>You are currently using 4 of your 5 included vehicles.</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <p style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>4 / 5 Vehicles</p>
                        <div style={{ width: '200px', height: '8px', backgroundColor: 'var(--bg-elevated)', borderRadius: '9999px', overflow: 'hidden' }}>
                            <div style={{ width: '80%', height: '100%', backgroundColor: 'var(--primary-accent)' }}></div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-2" style={{ gap: '2rem', maxWidth: '900px', margin: '0 auto' }}>
                {/* Free Plan */}
                <div className="glass-panel" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem' }}>
                        <span className="badge badge-secondary" style={{ backgroundColor: 'var(--bg-elevated)' }}>Active</span>
                    </div>
                    <h3 style={{ fontSize: '1.5rem' }}>Free</h3>
                    <p style={{ fontSize: '2.5rem', fontWeight: 800, margin: '1rem 0' }}>$0<span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/mo</span></p>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>For small fleets just getting started.</p>

                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                        {[
                            'Up to 5 Vehicles',
                            'Unlimited Compliance Documents',
                            'Max 3 Tenant Users',
                            'Basic Email Alerts',
                            'Community Support'
                        ].map((feature, i) => (
                            <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-primary)' }}>
                                <Check size={18} color="var(--primary-accent)" /> {feature}
                            </li>
                        ))}
                    </ul>

                    <button className="btn btn-secondary" style={{ width: '100%', marginTop: '2rem' }} disabled>Current Plan</button>
                </div>

                {/* Pro Plan */}
                <div className="glass-panel" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', border: '1px solid var(--secondary-accent)', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', background: 'linear-gradient(90deg, var(--primary-accent), var(--secondary-accent))' }}></div>

                    <h3 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>Pro <Zap size={20} color="var(--warning)" /></h3>
                    <p style={{ fontSize: '2.5rem', fontWeight: 800, margin: '1rem 0' }}>$49<span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/mo</span></p>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>For growing enterprises needing scale.</p>

                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                        {[
                            'Unlimited Vehicles',
                            'Unlimited Compliance Documents',
                            'Max 3 Tenant Users',
                            'Custom Alert Schedules',
                            'Priority Support'
                        ].map((feature, i) => (
                            <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-primary)' }}>
                                <Check size={18} color="var(--secondary-accent)" /> {feature}
                            </li>
                        ))}
                    </ul>

                    <button className="btn btn-primary" style={{ width: '100%', marginTop: '2rem', background: 'linear-gradient(135deg, var(--primary-accent), var(--secondary-accent))', boxShadow: '0 4px 14px 0 var(--secondary-glow)' }}>
                        Upgrade to Pro
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Subscription;
