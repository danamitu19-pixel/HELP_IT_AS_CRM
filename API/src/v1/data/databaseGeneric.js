let cases = [
    {
        id : 1,
        title: "Kan ikke logge på VPN",
        description: "Får feilmelding under pålogging etter oppdatering.",
        status: "Open",
        priority: 1, 
        owner: "Daniela Mitu",
        caseNumber: 1,
        dateCreated: "2024-01-15",
        customerName: "Ola Nordmann",
        customerEmail: "ola@gmail.com",
    },
    {
        id : 2,
        title: "E-post fungerer ikke",
        description: "Kan ikke sende eller motta e-post.",
        status: "In Progress",
        priority: 3,
        owner: "Kari Nordmann",
        caseNumber: 2,
        dateCreated: "2024-02-20",
        customerName: "Kari Nordmann",
        customerEmail: "nordmann@gmail.com",         
    },
    {
        id : 3,
        title: "Datamaskin krasjer ved oppstart",
        description: "Får blåskjerm ved oppstart av datamaskinen.",     
        status: "Closed",
        priority: 2,
        owner: "Lars Hansen",
        caseNumber: 3,
        dateCreated: "2024-03-10",
        customerName: "Lars Hansen",
        customerEmail: "lars@gmail.com",
    }

];

//Hente alle saker
const getAllCases = () => {
    return cases;
}

//Legge til ny sak
const addCase = (caseData) => {
    const id = cases.length ? cases[cases.length - 1].id + 1 : 1;
    const dateCreated = caseData.dateCreated || Date.now();
    const newCase = {id, ...caseData};
    cases.push(newCase);
    return newCase;
}

const getCaseById = (id) => {
    id = parseInt(id);
    if (isNaN(id)) return null; 
    return cases.find((caseItem) => caseItem.id === id); 
}

const deleteCaseById = (id) => {
    id = parseInt(id); 
    if (isNaN(id)) return false; 

    
    const index = cases.findIndex((caseItem) => caseItem.id === id);

    
    if (index !== -1) {
        cases.splice(index, 1);
        return true;
    }
    return false;
}

const updateCaseById = (id, updatedCase) => {
    id = parseInt(id); 
    if (isNaN(id)) return false; 

   
    const index = cases.findIndex((caseItem) => caseItem.id === id);
    if (index !== -1) {
        cases[index] = { ...cases[index], ...updatedCase };
        return cases[index];
    }
    return null;
}

module.exports = {
    getAllCases,
    addCase,
    getCaseById,
    deleteCaseById,
    updateCaseById
};