const express = require('express');
const router = express.Router();
const { listPublicProperties, getPublicProperty, getPublicCompany } = require('../controllers/publicController');

// No authenticate middleware on this router — these power the public,
// no-login customer-facing site.
router.get('/properties', listPublicProperties);
router.get('/properties/:id', getPublicProperty);
router.get('/company', getPublicCompany);

module.exports = router;
