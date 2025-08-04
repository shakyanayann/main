import { body, validationResult } from 'express-validator';

// Validation rules for different endpoints
export const loginValidation = [
  body('username').notEmpty().withMessage('Username is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];

export const adminLoginValidation = [
  body('admin_name').notEmpty().withMessage('Admin name is required'),
  body('admin_password').isLength({ min: 6 }).withMessage('Admin password must be at least 6 characters')
];

export const reservationValidation = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').notEmpty().withMessage('Phone number is required'),
  body('rev_date').isISO8601().withMessage('Valid date is required'),
  body('rev_time').notEmpty().withMessage('Time is required'),
  body('hours').isInt({ min: 1, max: 24 }).withMessage('Hours must be between 1 and 24'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number')
];

export const userValidation = [
  body('firstname').notEmpty().withMessage('First name is required'),
  body('lastname').notEmpty().withMessage('Last name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('username').isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];

// Middleware to handle validation errors
export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
}; 