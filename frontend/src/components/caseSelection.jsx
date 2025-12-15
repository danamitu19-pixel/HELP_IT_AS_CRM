import React, { useState, useEffect } from "react";
import {useNavigate} from 'react-router-dom';
import '../styles/caseDisplay.css';

const endpoint = "http://localhost:3000/api/v1/cases";

function CaseSelection() {
    const [cases, setCases] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCases = async () => {
            setLoading(true);
            try {
                const response = await fetch(endpoint);
                const result = await response.json();

                if (result.succes) {
                    setCases(result.data);
                } else {
                    setError('API returned failure: ' + (result.message || 'Unknown error.'));
                }
            } catch(err) {
                setError('Error fetching cases: ' + err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchCases();
    }, []);

    const handleEditClick = (caseId) => {
        navigate(`/updateCase/${caseId}`);
    };

    if (loading) return <div>Loading cases for selection...</div>
    if (error) return <div>Error: {error}</div>
    if (cases.length === 0) return <div>No cases available to update.</div>

    return (
        <div className="case-container">
            <h2 className="table-title">SELECT CASE TO UPDATE</h2>
            <table className="case-table">
                <thead>
                    <tr>
                        <th className="case-id">ID</th>
                        <th className="case-title">Title</th>
                        <th className="case-status">Status</th>
                        <th className="case-priority">Priority</th>
                        <th className="case-owner">Owner</th>
                        <th className="case-number">Case Number</th>
                        <th className="case-customer">Customer</th>
                        <th className="case-cemail">Customer Email</th>
                        <th className="case-actions">Action</th>
                        
                    </tr>
                </thead>
                <tbody>
                    {cases.map((caseItem) => (
                       <tr key={caseItem.id}>
                        <td data-label="ID">{caseItem.id}</td>
                        <td data-label="Title">{caseItem.title}</td>
                        <td data-label="Status">{caseItem.status}</td>
                        <td data-label="Priority">{caseItem.priority}</td>
                        <td data-label="Owner">{caseItem.owner}</td>
                        <td data-label="Case Number">{caseItem.caseNumber}</td>
                        <td data-label="Customer Name">{caseItem.customerName}</td>
                        <td data-label="Customer Email">{caseItem.customerEmail}</td>
                        <td data-label="Action">
                            <button className="edit-button" onClick={() => handleEditClick(caseItem.id)}>Edit</button>
                        </td>


                       </tr> 
                    ))}
                </tbody>

            </table>

        </div>
    )

}
export default CaseSelection;