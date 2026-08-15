const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/authMiddleware');
const { applyDataScope } = require('../middleware/roleMiddleware');
const { revenueReport, leadConversionReport, employeePerformanceReport } = require('../controllers/reportController');

router.get('/revenue', authenticate, applyDataScope, revenueReport);
router.get('/lead-conversion', authenticate, applyDataScope, leadConversionReport);
router.get('/performance/:employeeId?', authenticate, employeePerformanceReport);

module.exports = router;
