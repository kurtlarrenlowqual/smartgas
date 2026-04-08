import React, { useState, useEffect } from 'react';
import FuelEntryForm from '../components/FuelEntryForm';
import FuelEntryList from '../components/FuelEntryList';

const API_BASE = '/api';

export default function Dashboard() {
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const fetchEntries = async () => {
        setLoading(true);
        try {
            const response = await fetch(`${API_BASE}/fuel-entries`);
            if (!response.ok) throw new Error('Failed to fetch');
            const data = await response.json();
            setEntries(data);
        } catch (error) {
            setMessage('Error fetching entries: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEntries();
    }, []);

    const handleAddEntry = async (entry) => {
        try {
            const response = await fetch(`${API_BASE}/fuel-entries`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || '',
                },
                body: JSON.stringify(entry),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || data.message || 'Failed to add entry');
            }

            setEntries([...entries, data]);
            setMessage('Entry added successfully!');
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            setMessage('Error: ' + error.message);
        }
    };

    const handleDeleteEntry = async (id) => {
        if (!confirm('Are you sure?')) return;

        try {
            const response = await fetch(`${API_BASE}/fuel-entries/${id}`, {
                method: 'DELETE',
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || '',
                },
            });

            if (!response.ok) {
                throw new Error('Failed to delete entry');
            }

            setEntries(entries.filter(entry => entry.id !== id));
            setMessage('Entry deleted successfully!');
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            setMessage('Error: ' + error.message);
        }
    };

    return (
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
            <h1>Smart Gas Manager</h1>

            {message && (
                <div className={`alert alert-${message.includes('Error') ? 'error' : 'success'}`}>
                    {message}
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '20px' }}>
                <FuelEntryForm onAddEntry={handleAddEntry} />
                <FuelEntryList
                    entries={entries}
                    loading={loading}
                    onDeleteEntry={handleDeleteEntry}
                    onRefresh={fetchEntries}
                />
            </div>
        </div>
    );
}
