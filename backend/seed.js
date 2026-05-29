require('dotenv').config();
const mongoose = require('mongoose');
const Auction = require('./models/Auction');
const Bid = require('./models/Bid');
const Order = require('./models/Order');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Auction.deleteMany();
    await Bid.deleteMany();
    await Order.deleteMany();
    console.log('Cleared existing data');

    const sellerId = new mongoose.Types.ObjectId('64fc0a5b8e9b9c1d2e3f4a5b');
    const buyerId = new mongoose.Types.ObjectId('64fc0a5b8e9b9c1d2e3f4a5c');
    const bidderId = new mongoose.Types.ObjectId('64fc0a5b8e9b9c1d2e3f4a5d');

    // Create Auctions
    const auction1 = await Auction.create({
      title: 'Vintage Watch',
      description: 'A beautiful vintage watch.',
      startingPrice: 100,
      currentPrice: 150,
      endTime: new Date(Date.now() + 86400000), // Tomorrow
      status: 'active',
      sellerId: sellerId
    });

    const auction2 = await Auction.create({
      title: 'Antique Vase',
      description: 'A rare antique vase.',
      startingPrice: 200,
      currentPrice: 350,
      endTime: new Date(Date.now() - 86400000), // Yesterday
      status: 'ended',
      sellerId: sellerId,
      winnerId: buyerId
    });

    // Create Bids
    await Bid.create({
      auctionId: auction1._id,
      bidderId: bidderId,
      amount: 150
    });

    await Bid.create({
      auctionId: auction2._id,
      bidderId: bidderId,
      amount: 350
    });

    // Create Orders
    await Order.create({
      auctionId: auction2._id,
      sellerId: sellerId,
      buyerId: buyerId,
      amount: 350,
      status: 'paid'
    });

    console.log('Dummy data seeded successfully');
    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
