import React from 'react';
import { Plus, Search, Filter, MoreVertical, Edit, Trash2 } from 'lucide-react';

const Inventory: React.FC = () => {
    const mockVehicles = [
        { id: '1', number: 'XYZ-1234', make: 'Ford', model: 'Transit', docs: 3, status: 'Active' },
        { id: '2', number: 'ABC-5678', make: 'Mercedes', model: 'Sprinter', docs: 2, status: 'Warning' },
        { id: '3', number: 'LMN-9012', make: 'Volvo', model: 'VNL', docs: 4, status: 'Active' },
        { id: '4', number: 'PQR-3456', make: 'Peterbilt', model: '579', docs: 1, status: 'Danger' }
    ];

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>Fleet Inventory</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Manage your vehicles and their compliance documents</p>
                </div>
                <button className="btn btn-primary"><Plus size={18} /> Add Vehicle</button>
            </div>

            <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                    <div style={{ position: 'relative', flex: 1 }}>
                        <Search size={18} style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input type="text" placeholder="Search by vehicle number, make, or model..." className="input-field" style={{ width: '100%', paddingLeft: '2.5rem' }} />
                    </div>
                    <button className="btn btn-secondary"><Filter size={18} /> Filters</button>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Vehicle Number</th>
                                <th>Make & Model</th>
                                <th>Compliance Documents</th>
                                <th>Status</th>
                                <th style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockVehicles.map(v => (
                                <tr key={v.id}>
                                    <td style={{ fontWeight: 600 }}>{v.number}</td>
                                    <td>{v.make} {v.model}</td>
                                    <td>
                                        <span style={{ display: 'inline-flex', alignItems: 'center', backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '0.25rem 0.75rem', fontSize: '0.85rem' }}>
                                            {v.docs} Documents
                                        </span>
                                    </td>
                                    <td>
                                        <span className={`badge badge-${v.status.toLowerCase() === 'active' ? 'success' : v.status.toLowerCase() === 'warning' ? 'warning' : 'danger'}`}>
                                            {v.status}
                                        </span>
                                    </td>
                                    <td style={{ textAlign: 'right' }}>
                                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                            <button className="btn btn-secondary" style={{ padding: '0.5rem' }}><Edit size={16} /></button>
                                            <button className="btn btn-danger" style={{ padding: '0.5rem' }}><Trash2 size={16} /></button>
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

export default Inventory;
