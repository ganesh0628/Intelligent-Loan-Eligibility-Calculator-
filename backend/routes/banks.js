const express = require('express');
const router = express.Router();
const bankController = require('../controllers/bankController');

// @route   GET api/banks
// @desc    Get all banks
// @access  Public
router.get('/', bankController.getBanks);

module.exports = router;
