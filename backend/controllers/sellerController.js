const Order = require('../models/Order');
const mongoose = require('mongoose');

exports.getSellerStats = async (req, res) => {
  try {
    // For simplicity, we get sellerId from query params instead of auth middleware
    const sellerId = req.query.sellerId;
    if (!sellerId) {
      return res.status(400).json({ success: false, message: 'sellerId query parameter is required' });
    }

    const objectId = new mongoose.Types.ObjectId(sellerId);

    const totalOrders = await Order.countDocuments({ sellerId: objectId });
    
    const revenueResult = await Order.aggregate([
      { $match: { sellerId: objectId, status: { $in: ['paid', 'shipped', 'delivered'] } } },
      { $group: { _id: null, totalRevenue: { $sum: "$amount" } } }
    ]);
    
    const totalRevenue = revenueResult.length > 0 ? revenueResult[0].totalRevenue : 0;

    res.json({
      success: true,
      data: {
        totalOrders,
        totalRevenue
      }
    });
  } catch (error) {
    console.error('Error fetching seller stats:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
