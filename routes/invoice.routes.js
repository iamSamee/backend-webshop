const express = require('express');
const { createInvoice, updateInvoice, getAllInvoices, getInvoiceById, uploadInvoice } = require('../controller/invoice.controller');
const { upload } = require('../middlewares/uploadHnadler');
const invoiceRouter = express.Router();

invoiceRouter.post('/create', upload.fields([
    { name: 'selfie', maxCount: 1 },
    { name: 'prescription', maxCount: 1 },
]), createInvoice);
invoiceRouter.post('/upload', upload.fields([
    { name: 'galleryImages', maxCount: 10 },
    // { name: 'prescription', maxCount: 1 },
]), uploadInvoice);
invoiceRouter.put('/update', updateInvoice);
invoiceRouter.get('/get-all', getAllInvoices);
invoiceRouter.get('/get/:invoiceId', getInvoiceById);

module.exports = invoiceRouter;
