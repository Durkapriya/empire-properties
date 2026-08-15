const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/authMiddleware');
const { requireRole, applyDataScope } = require('../middleware/roleMiddleware');
const { listEmployees, getEmployee, updateEmployee, deactivateEmployee } = require('../controllers/employeeController');

router.get('/', authenticate, applyDataScope, listEmployees);
router.get('/:id', authenticate, getEmployee);
router.put('/:id', authenticate, requireRole('owner', 'teamLeader'), updateEmployee);
router.delete('/:id', authenticate, requireRole('owner'), deactivateEmployee);

module.exports = router;
