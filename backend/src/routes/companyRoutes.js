const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');
const { getCompanyDetails, updateCompanyDetails } = require('../controllers/companyController');

router.get('/', authenticate, getCompanyDetails);
router.put('/', authenticate, requireRole('owner'), updateCompanyDetails);

module.exports = router;
