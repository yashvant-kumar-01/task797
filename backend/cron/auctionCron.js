const cron = require('node-cron');
const Auction = require('../models/Auction');
const Bid = require('../models/Bid');

const initAuctionCron = () => {
  // Run every minute to check for ended auctions
  cron.schedule('* * * * *', async () => {
    try {
      // console.log('Running auction end timer cron job...');
      const now = new Date();
      
      // Find active auctions where endTime is passed
      const endedAuctions = await Auction.find({
        status: 'active',
        endTime: { $lte: now }
      });

      for (let auction of endedAuctions) {
        // Find the highest bid
        const highestBid = await Bid.findOne({ auctionId: auction._id }).sort({ amount: -1 });
        
        auction.status = 'ended';
        if (highestBid) {
          auction.winnerId = highestBid.bidderId;
          // You could optionally trigger Order creation here
          // console.log(`Auction ${auction._id} ended. Winner: ${auction.winnerId}`);
        } else {
          // console.log(`Auction ${auction._id} ended with no bids.`);
        }
        await auction.save();
      }
    } catch (error) {
      console.error('Error in auction cron job:', error);
    }
  });
  console.log('Auction cron job initialized.');
};

module.exports = { initAuctionCron };
