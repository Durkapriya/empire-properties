const { body, validationResult } = require('express-validator');

function handleValidation(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
}

const propertyValidationRules = [
  body('propertyName').notEmpty().withMessage('Property name is required'),
  body('propertyType').isIn(['Residential Plot', 'Commercial Plot', 'Agricultural Land', 'Villa', 'Apartment']),
  body('price').isNumeric().withMessage('Price must be a number'),
  body('area').isNumeric().withMessage('Area must be a number'),
];

const leadValidationRules = [
  body('customerName').notEmpty().withMessage('Customer name is required'),
  body('phone').isMobilePhone().withMessage('Valid phone number is required'),
];

module.exports = { handleValidation, propertyValidationRules, leadValidationRules };
