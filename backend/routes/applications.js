const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const applicationController = require('../controllers/applicationController');

// @route   POST api/applications/check-eligibility
// @desc    Check eligibility and apply for loans
// @access  Private
router.post('/check-eligibility', auth, applicationController.checkEligibility);

// @route   POST api/applications/calculate-loan
// @desc    Calculate max loan amount and eligible banks
// @access  Private
router.post('/calculate-loan', auth, applicationController.calculateLoan);

// @route   GET api/applications/history
// @desc    Get user's past applications
// @access  Private
router.get('/history', auth, applicationController.getHistory);

module.exports = router;
