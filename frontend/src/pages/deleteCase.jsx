
import React, { useState, useEffect } from 'react';
import SideBar from '../components/sideBar.jsx';
import '../styles/caseDisplay.css'; 
const endpoint = "http://localhost:3000/api/v1/cases"; 


function CaseRowForDeletion({ caseItem, onDelete }) {
    const handleClick = (e) => {
        e.stopPropagation(); 
        onDelete(caseItem.id, caseItem.title);
    };

    return (
        <tr key={caseItem.id}>
            <td data-label="Case ID">{caseItem.id}</td>
            <td data-label="Title">{caseItem.title}</td>
            <td data-label="Status" className={`status-${caseItem.status ? caseItem.status.toLowerCase().replace(' ', '-') : 'unknown'}`}>
                {caseItem.status}
            </td>
            <td data-label="Priority">{caseItem.priority}</td>
            <td data-label="Owner">{caseItem.owner}</td>
            <td data-label="Customer">{caseItem.customerName}</td>
            <td data-label="Action">
                <button 
                    onClick={handleClick} 
                    className="delete-button" 
                    style={{ backgroundColor: 'red', color: 'white', padding: '5px 10px', border: 'none', cursor: 'pointer' }}
                >
                    Delete
                </button>
            </td>
        </tr>
    );
}

function DeleteCasePage() {
    const activePath = '/deleteCase'; 
    const [cases, setCases] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    async function fetchCaseList() {
        setLoading(true);
        setError(null);
        try {
       
            const response = await fetch(endpoint);
            const result = await response.json();
            
            if (!response.ok || !result.success) { 
                const errorMessage = result.message || 'Failed to fetch cases list.';
                throw new Error(errorMessage);
            }
            
            setCases(result.data); 
        } catch (err) {
            console.error("List API Error:", err);
            setError(`Error fetching case list: ${err.message}.`); 
        } finally {
            setLoading(false);
        }
    }

    
    async function handleDeleteCase(caseId, caseTitle) {
      
        const isConfirmed = window.confirm(
            `Are you sure you want to permanently delete Case #${caseId}: "${caseTitle}"?`
        );

        if (!isConfirmed) return; 
        setLoading(true);
        setError(null);

        try {
           
            const response = await fetch(`${endpoint}/${caseId}`, {
                method: 'DELETE',
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                const errorMessage = result.message || 'API deletion failed.';
                throw new Error(errorMessage);
            }

           
            setCases(prevCases => prevCases.filter(c => c.id !== caseId));

            alert(`Case #${caseId} successfully deleted.`);
        } catch (err) {
            console.error("Deletion Error:", err);
            setError(`Deletion failed: ${err.message}`);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchCaseList();
    }, []);
    

    return (
        <div className="layout">
            <SideBar activePath={activePath} />
            <div className="content">
                <h1 className="header-title">Case Deletion</h1>
                
                {error && <p className="error-message" style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>}
                
                {loading && <p>Loading Cases...</p>}

                {!loading && !error && (
                    <div className="case-list-container">
                        <h3>Select Case to Delete:</h3>
                        {cases.length === 0 ? (
                            <p>No cases found to delete.</p>
                        ) : (
                            <table className="case-table">
                                <thead>
                                    <tr>
                                        <th className="case-id">ID</th>
                                        <th className="case-title">Title</th>
                                        <th className="case-status">Status</th>
                                        <th className="case-priority">Priority</th>
                                        <th className="case-owner">Owner</th>
                                        <th className="customer-name">Customer</th>
                                        <th className="case-action">Action</th> 
                                    </tr>
                                </thead>
                                <tbody>
                                    {cases.map(caseItem => (
                                        <CaseRowForDeletion
                                            key={caseItem.id}
                                            caseItem={caseItem}
                                            onDelete={handleDeleteCase}
                                        />
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default DeleteCasePage;