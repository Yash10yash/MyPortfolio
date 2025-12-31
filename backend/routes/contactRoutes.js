const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  createContact,
  getAllContacts,
} = require('../controllers/contactController');

// Validation rules
const contactValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address'),
  body('message')
    .trim()
    .notEmpty()
    .withMessage('Message is required')
    .isLength({ min: 10, max: 1000 })
    .withMessage('Message must be between 10 and 1000 characters'),
];

// Routes
router.post('/', contactValidation, createContact);
router.get('/', getAllContacts);

module.exports = router;

