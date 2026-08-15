const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/authMiddleware');
const { requireRole, applyDataScope } = require('../middleware/roleMiddleware');
const { propertyValidationRules, handleValidation } = require('../utils/validators');
const {
  listProperties, getProperty, createProperty, updateProperty, deleteProperty,
} = require('../controllers/propertyController');

router.get('/', authenticate, applyDataScope, listProperties);
router.get('/:id', authenticate, getProperty);
router.post('/', authenticate, requireRole('owner', 'teamLeader', 'salesEmployee'), propertyValidationRules, handleValidation, createProperty);
router.put('/:id', authenticate, requireRole('owner', 'teamLeader'), updateProperty);
router.delete('/:id', authenticate, requireRole('owner'), deleteProperty);

module.exports = router;
