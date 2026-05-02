const mongoose = require('mongoose');

const BankSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  minCibilScore: {
    type: Number,
    required: true,
  },
  minInterestRate: {
    type: Number,
    required: true,
  },
  maxInterestRate: {
    type: Number,
    required: true,
  }
});

// Adding indexing on CIBIL score for optimized querying
BankSchema.index({ minCibilScore: 1 });

module.exports = mongoose.model('Bank', BankSchema);
