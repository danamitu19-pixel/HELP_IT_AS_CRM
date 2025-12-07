const { getAllCases, addCase, getCaseById, deleteCaseById, updateCaseById } = require('../data/databaseGeneric');


const fetchAllCase = async (req, res) => {
    try {
        const cases = await getAllCases();
        res.status(200).json({ success: true, data: cases });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Something went wrong' });
    }
};
const fetchCaseById = async (req, res) => {  
    try {
        const caseItem = await getCaseById(req.params.id);
        res.status(200).json({ success: true, data: caseItem });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Something went wrong' });
    }
};

const createCase = async (req, res) => {
    try {
        const {
            title,
            description,
            status, 
            priority,
            owner,
            caseNumber,
            dateCreated,
            customerName,
            customerEmail       
        } = req.body;

        const newCase = await addCase({ 
            title,
            description,
            status,     
            priority,
            owner,
            caseNumber,
            dateCreated,
            customerName,
            customerEmail       
        });

        res.status(201).json({ success: true, data: newCase });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Something went wrong' });
    }
};


const modifyCase = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, status, priority, owner, caseNumber, dateCreated, customerName, customerEmail } = req.body;

        const updatedCase = await updateCaseById(id, { title, description, status, priority, owner, caseNumber, dateCreated, customerName, customerEmail });
        res.status(200).json({ success: true, data: updatedCase });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Something went wrong' });
    }
};

const removeCase = async (req, res) => {
    try {   
        const { id } = req.params;
        const success = await deleteCaseById(id);
        
        res.status(200).json({ success, message: success ? 'Case deleted successfully' : 'Case not found' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Something went wrong' });
    }
};

module.exports = {
    fetchAllCase,
    createCase,
    fetchCaseById,
    removeCase,
    modifyCase
};


