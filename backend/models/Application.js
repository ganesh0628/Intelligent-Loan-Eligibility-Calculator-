const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: String,
  age: Number,
  monthlyIncome: Number,
  employmentType: String,
  existingLoans: Number,
  cibilScore: Number,
  requiredLoanAmount: Number,
  loanPurpose: String,
  loanType: {
    type: String,
    enum: ['EMI', 'Normal'],
    default: 'EMI'
  },
  tenureYears: Number,
  hasAsset: {
    type: Boolean,
    default: false
  },
  assetType: String,
  assetValue: Number,
  eligibleEMI: Number,
  status: {
    type: String,
    enum: ['Approved', 'Rejected'],
    default: 'Rejected'
  },
  matchedBanks: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Bank'
  }],
  bankOffers: [{
    bankName: String,
    interestRate: Number,
    maxLoanAmount: Number,
    yearlyInterest: Number,
    emi: Number,
    totalPayable: Number,
    isAssetBacked: Boolean
  }],
  rejectionReason: String
}, { timestamps: true });

// Adding indexing on monthly income and cibil score
ApplicationSchema.index({ monthlyIncome: 1, cibilScore: 1 });

module.exports = mongoose.model('Application', ApplicationSchema);
