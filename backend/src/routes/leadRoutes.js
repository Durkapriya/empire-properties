const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/authMiddleware');
const { applyDataScope } = require('../middleware/roleMiddleware');
const { leadValidationRules, handleValidation } = require('../utils/validators');
const { listLeads, getLead, createLead, updateLeadStatus, addFollowUp } = require('../controllers/leadController');

router.get('/', authenticate, applyDataScope, listLeads);
router.get('/:id', authenticate, getLead);
router.post('/', authenticate, leadValidationRules, handleValidation, createLead);
router.put('/:id/status', authenticate, updateLeadStatus);
router.post('/:id/follow-up', authenticate, addFollowUp);

module.exports = router;
