import { body, param, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

const VALID_TIME_SLOTS = [
  '08:30-09:30',
  '09:30-10:30',
  '10:30-11:30',
  '11:30-12:30',
  '02:00-03:00',
  '03:00-04:00',
  '04:00-05:00',
  '05:00-06:00'
];

export const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array().map(e => ({ field: e.type === 'field' ? e.path : '', message: e.msg })) });
  }
  next();
};

export const validateLogin = [
  body('email').isEmail().withMessage('Please provide a valid email address.').normalizeEmail(),
  body('password').notEmpty().withMessage('Password cannot be empty.'),
  handleValidationErrors
];

export const validateBooking = [
  body('patientName')
    .trim()
    .notEmpty().withMessage('Patient name is required.')
    .isLength({ max: 100 }).withMessage('Name cannot exceed 100 characters.'),
  body('age')
    .isInt({ min: 0, max: 120 }).withMessage('Please enter a valid age (0 to 120).'),
  body('gender')
    .trim()
    .isIn(['Male', 'Female', 'Other']).withMessage('Gender must be Male, Female, or Other.'),
  body('phone')
    .trim()
    .matches(/^[6-9]\d{9}$/).withMessage('Please enter a valid 10-digit Indian mobile number (e.g. 9985897927).'),
  body('email')
    .trim()
    .isEmail().withMessage('Please enter a valid email address.')
    .normalizeEmail(),
  body('problemDescription')
    .trim()
    .notEmpty().withMessage('Please describe your dental problem/symptoms.')
    .isLength({ max: 1000 }).withMessage('Description must be under 1000 characters.'),
  body('treatmentId')
    .optional({ nullable: true })
    .isUUID().withMessage('Invalid treatment reference.'),
  body('preferredDate')
    .trim()
    .matches(/^\d{4}-\d{2}-\d{2}$/).withMessage('Preferred date must be in YYYY-MM-DD format.')
    .custom((value) => {
      const date = new Date(value);
      if (isNaN(date.getTime())) {
        throw new Error('Invalid date.');
      }
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (date < today) {
        throw new Error('Appointment date cannot be in the past.');
      }
      return true;
    }),
  body('preferredTimeSlot')
    .trim()
    .isIn(VALID_TIME_SLOTS).withMessage('Invalid appointment time slot chosen.'),
  handleValidationErrors
];

export const validateAppointmentStatusUpdate = [
  param('id').isUUID().withMessage('Invalid appointment ID.'),
  body('status')
    .isIn(['ACCEPTED', 'REJECTED', 'COMPLETED', 'CANCELLED'])
    .withMessage('Invalid appointment status.'),
  
  // Conditionally validate estimated arrival & waiting time if status is ACCEPTED
  body('estimatedArrivalTime')
    .if(body('status').equals('ACCEPTED'))
    .optional({ nullable: true })
    .trim(),
  body('waitingTime')
    .if(body('status').equals('ACCEPTED'))
    .optional({ nullable: true })
    .trim(),
  body('adminMessage')
    .if(body('status').equals('ACCEPTED'))
    .optional({ nullable: true })
    .trim(),
    
  // Conditionally validate rejection fields if status is REJECTED
  body('rejectionReason')
    .if(body('status').equals('REJECTED'))
    .trim()
    .notEmpty().withMessage('Rejection reason is required.'),
  body('suggestedDate')
    .if(body('status').equals('REJECTED'))
    .optional({ nullable: true, checkFalsy: true })
    .trim()
    .matches(/^\d{4}-\d{2}-\d{2}$/).withMessage('Suggested date must be in YYYY-MM-DD format.'),
  body('suggestedTime')
    .if(body('status').equals('REJECTED'))
    .optional({ nullable: true, checkFalsy: true })
    .trim()
    .isIn(VALID_TIME_SLOTS).withMessage('Suggested time slot is invalid.'),
  handleValidationErrors
];
