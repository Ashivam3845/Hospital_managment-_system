const axios = require('axios');

const BASE_URL = 'http://localhost:9000';

async function seed() {
    try {
        console.log("-----------------------------------------");
        console.log("Seeding Admin...");
        await axios.post(`${BASE_URL}/user/register`, { name: 'Admin User', email: 'admin@hms.com', password: 'Admin@123', role: 'ADMIN' }).catch(e => console.log(e?.response?.data?.errorMessage || 'Skipped'));
        
        console.log("Seeding Doctors...");
        await axios.post(`${BASE_URL}/user/register`, { name: 'Dr. John Doe', email: 'doctor1@hms.com', password: 'Doctor@123', role: 'DOCTOR' }).catch(e => console.log(e?.response?.data?.errorMessage || 'Skipped'));
        await axios.post(`${BASE_URL}/user/register`, { name: 'Dr. Sarah Smith', email: 'doctor2@hms.com', password: 'Doctor@123', role: 'DOCTOR' }).catch(e => console.log(e?.response?.data?.errorMessage || 'Skipped'));
        
        console.log("Seeding Patients...");
        await axios.post(`${BASE_URL}/user/register`, { name: 'Jane Doe', email: 'patient1@hms.com', password: 'Patient@123', role: 'PATIENT' }).catch(e => console.log(e?.response?.data?.errorMessage || 'Skipped'));
        await axios.post(`${BASE_URL}/user/register`, { name: 'Mark Johnson', email: 'patient2@hms.com', password: 'Patient@123', role: 'PATIENT' }).catch(e => console.log(e?.response?.data?.errorMessage || 'Skipped'));

        // Login as Admin to get token
        console.log("Logging in as Admin to seed pharmacy...");
        const loginRes = await axios.post(`${BASE_URL}/user/login`, { email: 'admin@hms.com', password: 'Admin@123' });
        const token = loginRes.data;
        const headers = { Authorization: `Bearer ${token}` };

        console.log("Seeding Medicines...");
        let med1Id, med2Id, med3Id;
        try {
            const med1 = await axios.post(`${BASE_URL}/pharmacy/medicines/add`, { name: 'Paracetamol', dosage: '500mg', category: 'ANALGESIC', type: 'TABLET', manufacturer: 'GSK', unitPrice: 10, stock: 0 }, { headers });
            med1Id = med1.data;
        } catch(e) { console.log(e?.response?.data?.errorMessage || 'Skipped Med 1'); med1Id = 1; }
        
        try {
            const med2 = await axios.post(`${BASE_URL}/pharmacy/medicines/add`, { name: 'Amoxicillin', dosage: '250mg', category: 'ANTIBIOTIC', type: 'CAPSULE', manufacturer: 'Pfizer', unitPrice: 20, stock: 0 }, { headers });
            med2Id = med2.data;
        } catch(e) { console.log(e?.response?.data?.errorMessage || 'Skipped Med 2'); med2Id = 2; }
        
        try {
            const med3 = await axios.post(`${BASE_URL}/pharmacy/medicines/add`, { name: 'Cough Syrup', dosage: '100ml', category: 'OTHER', type: 'SYRUP', manufacturer: 'Cipla', unitPrice: 50, stock: 0 }, { headers });
            med3Id = med3.data;
        } catch(e) { console.log(e?.response?.data?.errorMessage || 'Skipped Med 3'); med3Id = 3; }

        console.log("Seeding Inventory...");
        try { await axios.post(`${BASE_URL}/pharmacy/inventory/add`, { medicineId: med1Id, batchNo: 'B001', quantity: 100, initialQuantity: 100, expiryDate: '2027-12-31' }, { headers }); } catch(e) { console.log(e?.response?.data?.errorMessage || 'Skipped Inv 1'); }
        try { await axios.post(`${BASE_URL}/pharmacy/inventory/add`, { medicineId: med2Id, batchNo: 'B002', quantity: 50, initialQuantity: 50, expiryDate: '2028-01-31' }, { headers }); } catch(e) { console.log(e?.response?.data?.errorMessage || 'Skipped Inv 2'); }
        try { await axios.post(`${BASE_URL}/pharmacy/inventory/add`, { medicineId: med3Id, batchNo: 'B003', quantity: 200, initialQuantity: 200, expiryDate: '2026-06-30' }, { headers }); } catch(e) { console.log(e?.response?.data?.errorMessage || 'Skipped Inv 3'); }

        console.log("Seeding Sales...");
        try {
            await axios.post(`${BASE_URL}/pharmacy/sales/create`, { 
                prescriptionId: 1, 
                buyerName: 'Jane Doe', 
                buyerContact: '9876543210', 
                totalAmount: 30, 
                saleItems: [{ medicineId: med1Id, quantity: 3, unitPrice: 10, totalPrice: 30 }] 
            }, { headers });
        } catch(e) { console.log(e?.response?.data?.errorMessage || 'Skipped Sale'); }

        console.log("-----------------------------------------");
        console.log("✅ Seeding Complete! The data is now retained in the database files.");
    } catch (e) {
        console.error("❌ Fatal Error seeding:", e?.response?.data || e.message);
    }
}

seed();
