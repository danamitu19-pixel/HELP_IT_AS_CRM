import { useState, useEffect } from "react";
import '../styles/caseDisplay.css';
const endpoint = "http://localhost:3000/api/v1/cases";

function CaseDisplay() {
    const [cases, setCases] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCases = async () => {
            setLoading(true);
            try {
                const response = await fetch(endpoint);
                const result = await response.json();
                if (!response.success) {
                    setCases(result.data);
                }
            } catch (err) {
                setError('Error' + err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchCases();
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="case-container">
            <h2 className="table-title">All Cases</h2>
            <table className="case-table">
                <thead>
                    <tr>
                        <th className="case-id">Case ID</th>
                        <th className="case-title">Title</th>
                        <th className="case-description">Descrption</th>
                        <th className="case-status">Status</th>
                        <th className="case-priority">Priority</th>
                        <th className="case-owner">Owner</th>
                        <th className="case-number">Case Number</th>
                        <th className="case-date">Date</th>
                        <th className="customer-name">Customer</th>
                        <th className="customer-email">Customer Email</th>
                    </tr>
                </thead>
                <tbody>
                    {cases.map((caseItem) => (
                        <tr key={caseItem.id}>
                            <td data-label="Case ID">{caseItem.id}</td>
                            <td data-label="Title">{caseItem.title}</td>
                            <td data-label="Description">{caseItem.description}</td>
                            <td 
                                data-label="Status" 
                                className={`status-${caseItem.status ? caseItem.status.toLowerCase().replace(' ', '-') : 'unknown'}`}
                            >
                                {caseItem.status}
                            </td>
                            <td data-label="Priority">{caseItem.priority}</td>
                            <td data-label="Owner">{caseItem.owner}</td>
                            <td data-label="Case Number">{caseItem.caseNumber}</td>
                            <td data-label="Date">{new Date(caseItem.dateCreated).toLocaleDateString()}</td>
                            <td data-label="Customer">{caseItem.customerName}</td>
                            <td data-label="Customer Email">{caseItem.customerEmail}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

}
export default CaseDisplay;