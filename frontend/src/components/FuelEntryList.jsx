import React from 'react';

export default function FuelEntryList({ entries, loading, onDeleteEntry, onRefresh }) {
    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ margin: 0 }}>Fuel Entries</h2>
                <button onClick={onRefresh} className="btn btn-primary">
                    Refresh
                </button>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '20px', color: '#2563eb' }}>
                    Loading...
                </div>
            ) : entries.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 20px', color: '#9ca3af' }}>
                    <p>No fuel entries yet. Add one using the form on the left.</p>
                </div>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Amount</th>
                            <th>Price/Unit</th>
                            <th>Total</th>
                            <th>Location</th>
                            <th>Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {entries.map(entry => (
                            <tr key={entry.id}>
                                <td>{parseFloat(entry.amount).toFixed(2)}</td>
                                <td>₱{parseFloat(entry.price_per_unit).toFixed(2)}</td>
                                <td>₱{(parseFloat(entry.amount) * parseFloat(entry.price_per_unit)).toFixed(2)}</td>
                                <td>{entry.location || '-'}</td>
                                <td>{new Date(entry.created_at).toLocaleDateString()}</td>
                                <td>
                                    <button
                                        onClick={() => onDeleteEntry(entry.id)}
                                        className="btn btn-danger"
                                        style={{ padding: '6px 12px', fontSize: '12px' }}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}
