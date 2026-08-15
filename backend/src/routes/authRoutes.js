const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');
const { createEmployee, getProfile, updatePassword } = require('../controllers/authController');

router.post('/create-employee', authenticate, requireRole('owner', 'teamLeader'), createEmployee);
router.get('/profile', authenticate, getProfile);
router.put('/update-password', authenticate, updatePassword);

module.exports = router;
