const express = require('express');
const router = express.Router();
const { getSellerStats } = require('../controllers/sellerController');

// Route for seller stats
router.get('/stats', getSellerStats);

module.exports = router;
