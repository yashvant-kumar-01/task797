const express = require('express');
const router = express.Router();
const { getAdminStats } = require('../controllers/adminController');

// Route for admin stats
router.get('/stats', getAdminStats);

module.exports = router;
