const express = require('express');
const { fetchAllCase, createCase, fetchCaseById, removeCase, modifyCase } = require('../controllers/casesControllers');
const router = express.Router();

// Hente alle saker
router.get('/', fetchAllCase);

// Hente sak etter ID
router.get('/:id', fetchCaseById);   

// Legge til ny sak
router.post('/', createCase);  

// Oppdatere sak etter ID
router.put('/:id', modifyCase);

// Slette sak etter ID
router.delete('/:id', removeCase);  

module.exports = router;