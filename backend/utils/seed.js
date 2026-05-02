const Bank = require('../models/Bank');

const banksData = [
  { name: 'State Bank of India', minCibilScore: 700, minInterestRate: 9, maxInterestRate: 12 },
  { name: 'HDFC Bank', minCibilScore: 750, minInterestRate: 10, maxInterestRate: 13 },
  { name: 'ICICI Bank', minCibilScore: 720, minInterestRate: 10.5, maxInterestRate: 14 },
  { name: 'Axis Bank', minCibilScore: 730, minInterestRate: 11, maxInterestRate: 15 },
  { name: 'Kotak Mahindra Bank', minCibilScore: 740, minInterestRate: 10.99, maxInterestRate: 16 },
  { name: 'Punjab National Bank', minCibilScore: 680, minInterestRate: 9, maxInterestRate: 13 },
  { name: 'Bank of Baroda', minCibilScore: 700, minInterestRate: 9.5, maxInterestRate: 13 },
  { name: 'Canara Bank', minCibilScore: 700, minInterestRate: 9, maxInterestRate: 12.5 },
  { name: 'IndusInd Bank', minCibilScore: 750, minInterestRate: 11, maxInterestRate: 16 },
  { name: 'Yes Bank', minCibilScore: 720, minInterestRate: 10.5, maxInterestRate: 15.5 },
];

const seedBanks = async () => {
  try {
    const count = await Bank.countDocuments();
    if (count === 0) {
      await Bank.insertMany(banksData);
      console.log('Indian Banks data seeded successfully!');
    }
  } catch (err) {
    console.error('Error seeding banks:', err);
  }
};

module.exports = seedBanks;
