
import React, { useState } from 'react';

const endpoint = "http://localhost:3000/api/v1/cases"; 

function CaseUpdateForm({ caseId, initialData, onUpdateSuccess, onCancel }) {
    
    const [formData, setFormData] = useState(initialData);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState(null);

    function handleChange(e) {
        const { name, value } = e.target;
        const newValue = name === 'priority' ? parseInt(value) : value; 
        setFormData(prev => ({ ...prev, [name]: newValue }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setIsSaving(true);
        setError(null);

        try {
            const response = await fetch(`${endpoint}/${caseId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData), 
            });

            const result = await response.json();

            
            if (!response.ok || !result.success) { 
                const errorMessage = result.message || 'API update failed.';
                throw new Error(errorMessage);
            }

            onUpdateSuccess(caseId);
        } catch (err) {
            console.error("Update Error:", err);
            setError(`Update failed: ${err.message}`);
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="case-update-form">
            <h3 style={{ marginBottom: '20px' }}>Editing Case #{caseId} - {formData.title}</h3>
            
            <div className="form-group">
                <label htmlFor="title">Title/Subject:</label>
                <input type="text" id="title" name="title" value={formData.title || ''} onChange={handleChange} required />
            </div>
            
            <div className="form-group">
                <label htmlFor="description">Description:</label>
                <textarea id="description" name="description" rows="3" value={formData.description || ''} onChange={handleChange} required></textarea>
            </div>

            <div className="form-group">
                <label htmlFor="status">Current Status:</label>
                <select id="status" name="status" value={formData.status || 'Open'} onChange={handleChange} required>
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Waiting for Customer">Waiting for Customer</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Closed">Closed</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="priority">Priority:</label>
                <input type="number" id="priority" name="priority" value={formData.priority || 1} onChange={handleChange} min="1" max="5" required />
            </div>

            <div className="form-group">
                <label htmlFor="owner">Assigned Owner:</label>
                <input type="text" id="owner" name="owner" value={formData.owner || ''} onChange={handleChange} required />
            </div>
            
            <p style={{ marginTop: '15px', color: 'gray' }}>
                Customer: {formData.customerName} ({formData.customerEmail})
            </p>

            {error && <p className="error-message" style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>}

            <div className="form-actions" style={{ marginTop: '20px' }}>
                <button type="submit" disabled={isSaving} className="submit-button">
                    {isSaving ? 'Saving Changes...' : 'Save Update'}
                </button>
                <button type="button" onClick={onCancel} className="cancel-button" style={{ marginLeft: '10px' }}>
                    Cancel
                </button>
            </div>
        </form>
    );
}

export default CaseUpdateForm;