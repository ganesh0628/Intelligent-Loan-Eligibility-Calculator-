const Application = require('../models/Application');
const Bank = require('../models/Bank');

const bankRates = {
  "State Bank of India": {
    home: { "750": 8.4, "700": 8.7, "650": 9.2 },
    car: { "750": 9, "700": 9.5, "650": 10.5 },
    education: { "750": 8, "700": 8.5, "650": 9 },
    business: { "750": 11, "700": 12.5, "650": 14 },
    gold: { "750": 9.5, "700": 10, "650": 11 },
    medical: { "750": 10.5, "700": 11.5, "650": 13 },
    travel: { "750": 11, "700": 12, "650": 13.5 },
    wedding: { "750": 11.5, "700": 12.5, "650": 14 },
    other: { "750": 12, "700": 13, "650": 15 }
  },
  "HDFC Bank": {
    home: { "750": 8.5, "700": 9, "650": 9.5 },
    car: { "750": 9.25, "700": 10, "650": 11 },
    education: { "750": 8.5, "700": 9, "650": 9.5 },
    business: { "750": 12, "700": 13, "650": 15 },
    gold: { "750": 10, "700": 11, "650": 12 },
    medical: { "750": 11, "700": 12.5, "650": 14 },
    travel: { "750": 11.5, "700": 13, "650": 15 },
    wedding: { "750": 12, "700": 13.5, "650": 15.5 },
    other: { "750": 12.5, "700": 14, "650": 16 }
  },
  "ICICI Bank": {
    home: { "750": 8.6, "700": 9.1, "650": 9.8 },
    car: { "750": 9.3, "700": 10.2, "650": 11.5 },
    education: { "750": 8.7, "700": 9.2, "650": 10 },
    business: { "750": 12.5, "700": 13.5, "650": 15.5 },
    gold: { "750": 10.2, "700": 11.2, "650": 12.5 },
    medical: { "750": 11.2, "700": 12.7, "650": 14.5 },
    travel: { "750": 11.8, "700": 13.2, "650": 15 },
    wedding: { "750": 12.2, "700": 13.8, "650": 16 },
    other: { "750": 13, "700": 14.5, "650": 17 }
  },
  "Axis Bank": {
    home: { "750": 8.7, "700": 9.3, "650": 10 },
    car: { "750": 9.5, "700": 10.5, "650": 12 },
    education: { "750": 8.9, "700": 9.5, "650": 10.2 },
    business: { "750": 13, "700": 14, "650": 16 },
    gold: { "750": 10.5, "700": 11.5, "650": 13 },
    medical: { "750": 11.5, "700": 13, "650": 15 },
    travel: { "750": 12, "700": 13.5, "650": 15.5 },
    wedding: { "750": 12.5, "700": 14, "650": 16.5 },
    other: { "750": 13.5, "700": 15, "650": 17 }
  },
  "Kotak Mahindra Bank": {
    home: { "750": 8.75, "700": 9.4, "650": 10.2 },
    car: { "750": 9.6, "700": 10.6, "650": 12.2 },
    education: { "750": 9, "700": 9.7, "650": 10.5 },
    business: { "750": 13.5, "700": 14.5, "650": 16.5 },
    gold: { "750": 10.8, "700": 11.8, "650": 13.2 },
    medical: { "750": 11.8, "700": 13.2, "650": 15.2 },
    travel: { "750": 12.2, "700": 13.8, "650": 16 },
    wedding: { "750": 12.8, "700": 14.2, "650": 16.8 },
    other: { "750": 13.8, "700": 15.5, "650": 17.5 }
  },
  "Punjab National Bank": {
    home: { "750": 8.4, "700": 8.8, "650": 9.3 },
    car: { "750": 9.1, "700": 9.6, "650": 10.8 },
    education: { "750": 8.2, "700": 8.7, "650": 9.2 },
    business: { "750": 11.5, "700": 12.8, "650": 14.5 },
    gold: { "750": 9.7, "700": 10.5, "650": 11.5 },
    medical: { "750": 10.8, "700": 11.8, "650": 13.5 },
    travel: { "750": 11.2, "700": 12.5, "650": 14 },
    wedding: { "750": 11.8, "700": 13, "650": 14.8 },
    other: { "750": 12.2, "700": 13.5, "650": 15.5 }
  },
  "Bank of Baroda": {
    home: { "750": 8.5, "700": 8.9, "650": 9.4 },
    car: { "750": 9.2, "700": 9.8, "650": 11 },
    education: { "750": 8.3, "700": 8.8, "650": 9.3 },
    business: { "750": 11.8, "700": 13, "650": 14.8 },
    gold: { "750": 9.8, "700": 10.6, "650": 11.8 },
    medical: { "750": 11, "700": 12, "650": 13.8 },
    travel: { "750": 11.5, "700": 12.8, "650": 14.5 },
    wedding: { "750": 12, "700": 13.5, "650": 15 },
    other: { "750": 12.5, "700": 14, "650": 16 }
  },
  "Canara Bank": {
    home: { "750": 8.4, "700": 8.8, "650": 9.3 },
    car: { "750": 9.1, "700": 9.7, "650": 10.9 },
    education: { "750": 8.2, "700": 8.7, "650": 9.2 },
    business: { "750": 11.7, "700": 12.9, "650": 14.6 },
    gold: { "750": 9.6, "700": 10.4, "650": 11.6 },
    medical: { "750": 10.9, "700": 11.9, "650": 13.6 },
    travel: { "750": 11.3, "700": 12.6, "650": 14.2 },
    wedding: { "750": 11.9, "700": 13.2, "650": 14.9 },
    other: { "750": 12.3, "700": 13.8, "650": 15.8 }
  },
  "IndusInd Bank": {
    home: { "750": 8.8, "700": 9.5, "650": 10.5 },
    car: { "750": 9.7, "700": 10.8, "650": 12.5 },
    education: { "750": 9.2, "700": 9.9, "650": 11 },
    business: { "750": 13.8, "700": 14.8, "650": 17 },
    gold: { "750": 11, "700": 12, "650": 13.5 },
    medical: { "750": 12, "700": 13.5, "650": 15.5 },
    travel: { "750": 12.5, "700": 14, "650": 16 },
    wedding: { "750": 13, "700": 14.5, "650": 17 },
    other: { "750": 14, "700": 15.5, "650": 18 }
  },
  "Yes Bank": {
    home: { "750": 8.9, "700": 9.6, "650": 10.8 },
    car: { "750": 9.8, "700": 11, "650": 13 },
    education: { "750": 9.3, "700": 10, "650": 11.2 },
    business: { "750": 14, "700": 15, "650": 17.5 },
    gold: { "750": 11.2, "700": 12.5, "650": 14 },
    medical: { "750": 12.2, "700": 13.8, "650": 16 },
    travel: { "750": 12.8, "700": 14.5, "650": 16.5 },
    wedding: { "750": 13.5, "700": 15, "650": 17.8 },
    other: { "750": 14.5, "700": 16, "650": 18.5 }
  }
};

// Utility function to demonstrate closures
const createEligibilityChecker = (minCibil, minIncome) => {
  return function(cibil, income) {
    return cibil >= minCibil && income >= minIncome;
  };
};

const checkBasicEligibility = createEligibilityChecker(650, 20000);

exports.checkEligibility = async (req, res) => {
  try {
    const { name, age, monthlyIncome, employmentType, existingLoans, cibilScore } = req.body;
    
    // Demonstrate Hoisting: we can use computeRatio before it's "defined" down below due to function keyword hoisting.
    const dtiRatio = computeRatio(existingLoans, monthlyIncome);
    
    // Check initial rigid boundaries
    if (!checkBasicEligibility(cibilScore, monthlyIncome)) {
      const application = new Application({
        user: req.user.id,
        name, age, monthlyIncome, employmentType, existingLoans, cibilScore,
        status: 'Rejected',
        rejectionReason: cibilScore < 650 ? 'CIBIL score below 650' : 'Monthly income below ₹20,000'
      });
      await application.save();
      return res.json({ status: 'Rejected', reason: application.rejectionReason });
    }

    // Filter banks using $lte. Using arrow functions and 'this' conceptually in callbacks.
    const eligibleBanks = await Bank.find({ minCibilScore: { $lte: cibilScore } }).sort({ minInterestRate: 1 });
    
    if (eligibleBanks.length === 0) {
      const application = new Application({
        user: req.user.id,
        name, age, monthlyIncome, employmentType, existingLoans, cibilScore,
        status: 'Rejected',
        rejectionReason: 'No matching banks found for your profile.'
      });
      await application.save();
      return res.json({ status: 'Rejected', reason: application.rejectionReason });
    }

    const application = new Application({
      user: req.user.id,
      name, age, monthlyIncome, employmentType, existingLoans, cibilScore,
      status: 'Approved',
      matchedBanks: eligibleBanks.map(b => b._id)
    });
    
    await application.save();

    // Demonstrate aggregation pipeline to compute average interest rate for matching banks
    const bankIds = eligibleBanks.map(b => b._id);
    const analytics = await Bank.aggregate([
      { $match: { _id: { $in: bankIds } } },
      { $group: { _id: null, avgInterest: { $avg: '$minInterestRate' } } }
    ]);
    const avgInterestRate = analytics.length > 0 ? analytics[0].avgInterest.toFixed(2) : 0;

    res.json({
      status: 'Approved',
      matchedBanks: eligibleBanks,
      analytics: {
        avgInterestRate,
        message: 'Your profile matches multiple banks. See analytics above.'
      }
    });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

function computeRatio(loans, income) {
  if (income === 0) return 0;
  return loans / income;
}

const maxTenureMap = {
  "personal": 10,
  "home": 30,
  "car": 5,
  "education": 10,
  "business": 10,
  "gold": 10,
  "medical": 10,
  "travel": 5,
  "wedding": 10,
  "other": 5
};

const salaryMultiplierMap = {
  "home": 30,
  "car": 15,
  "personal": 20,
  "education": 20,
  "business": 20,
  "gold": 20,
  "medical": 20,
  "travel": 20,
  "wedding": 20,
  "other": 20
};

exports.calculateLoan = async (req, res) => {
  try {
    const { name, age, monthlyIncome, employmentType, existingLoans, cibilScore, requiredLoanAmount, loanPurpose, loanType, tenureYears, hasAsset, assetType, assetValue } = req.body;

    const purposeKey = loanPurpose.toLowerCase().split(' ')[0]; // e.g. "Home Loan" -> "home"
    const maxTenure = maxTenureMap[purposeKey] || 5;
    const salaryMultiplier = salaryMultiplierMap[purposeKey] || 20;

    const collateralValue = hasAsset ? Number(assetValue) : 0;
    const maxAllowedBySalary = (monthlyIncome * salaryMultiplier) + collateralValue;

    // Validation 1: Salary Limit Check
    if (requiredLoanAmount > maxAllowedBySalary) {
      const application = new Application({
        user: req.user.id,
        name, age, monthlyIncome, employmentType, existingLoans, cibilScore, requiredLoanAmount, loanPurpose, loanType, tenureYears, hasAsset, assetType, assetValue: collateralValue,
        status: 'Rejected',
        rejectionReason: `Requested loan exceeds eligible limit based on income and assets (Max allowed: ₹${maxAllowedBySalary.toLocaleString()})`
      });
      await application.save();
      return res.json({ status: 'Rejected', reason: application.rejectionReason });
    }

    // Validation 2: Tenure Check
    if (tenureYears < 1 || tenureYears > maxTenure) {
       const application = new Application({
        user: req.user.id,
        name, age, monthlyIncome, employmentType, existingLoans, cibilScore, requiredLoanAmount, loanPurpose, loanType, tenureYears, hasAsset, assetType, assetValue: collateralValue,
        status: 'Rejected',
        rejectionReason: `Tenure must be between 1 and ${maxTenure} years for this loan type.`
      });
      await application.save();
      return res.json({ status: 'Rejected', reason: application.rejectionReason });
    }

    const eligibleEMI = (0.5 * monthlyIncome) - existingLoans;

    if (eligibleEMI <= 0 || cibilScore < 650) {
      const application = new Application({
        user: req.user.id,
        name, age, monthlyIncome, employmentType, existingLoans, cibilScore, requiredLoanAmount, loanPurpose, loanType, tenureYears, hasAsset, assetType, assetValue: collateralValue,
        eligibleEMI,
        status: 'Rejected',
        rejectionReason: cibilScore < 650 ? 'CIBIL score below 650' : 'High existing obligations (FOIR > 50%)'
      });
      await application.save();
      return res.json({ status: 'Rejected', reason: application.rejectionReason });
    }

    let offers = [];

    // Closure for EMI calculation
    const calculateEMI = (principal, annualRate, tenureMonths) => {
      const r = (annualRate / 100) / 12;
      const n = tenureMonths;
      return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    };

    // Calculate max loan amount
    const calculateMaxLoan = (emi, annualRate, tenureMonths) => {
      const r = (annualRate / 100) / 12;
      const n = tenureMonths;
      return (emi * (Math.pow(1 + r, n) - 1)) / (r * Math.pow(1 + r, n));
    };

    let cibilTier = "650";
    if (cibilScore >= 750) cibilTier = "750";
    else if (cibilScore >= 700) cibilTier = "700";

    for (const [bankName, categories] of Object.entries(bankRates)) {
      const categoryRates = categories[purposeKey] || categories["other"];
      const interestRate = categoryRates[cibilTier];
      
      const tenureMonths = tenureYears * 12;

      if (loanType === 'EMI') {
        const maxLoanAmount = calculateMaxLoan(eligibleEMI, interestRate, tenureMonths);
        const emi = calculateEMI(requiredLoanAmount, interestRate, tenureMonths);
        const totalPayable = emi * tenureMonths;

        if (emi <= eligibleEMI) {
          offers.push({
            bankName,
            interestRate,
            maxLoanAmount: Math.round(maxLoanAmount),
            emi: Math.round(emi),
            totalPayable: Math.round(totalPayable),
            isAssetBacked: false
          });
        } else if (hasAsset && (maxLoanAmount + collateralValue >= requiredLoanAmount)) {
          offers.push({
            bankName,
            interestRate,
            maxLoanAmount: Math.round(maxLoanAmount),
            emi: Math.round(emi),
            totalPayable: Math.round(totalPayable),
            isAssetBacked: true
          });
        }
      } else if (loanType === 'Normal') {
        // Simple Interest logic
        const yearlyInterest = requiredLoanAmount * (interestRate / 100);
        const totalPayable = requiredLoanAmount + (yearlyInterest * tenureYears);
        const monthlyObligation = yearlyInterest / 12;

        const maxYearlyInterest = eligibleEMI * 12;
        const maxLoanAmount = maxYearlyInterest / (interestRate / 100);

        if (monthlyObligation <= eligibleEMI) {
          offers.push({
            bankName,
            interestRate,
            maxLoanAmount: Math.round(maxLoanAmount),
            yearlyInterest: Math.round(yearlyInterest),
            totalPayable: Math.round(totalPayable),
            isAssetBacked: false
          });
        } else if (hasAsset && (maxLoanAmount + collateralValue >= requiredLoanAmount)) {
          offers.push({
            bankName,
            interestRate,
            maxLoanAmount: Math.round(maxLoanAmount),
            yearlyInterest: Math.round(yearlyInterest),
            totalPayable: Math.round(totalPayable),
            isAssetBacked: true
          });
        }
      }
    }

    if (offers.length === 0) {
      const application = new Application({
        user: req.user.id,
        name, age, monthlyIncome, employmentType, existingLoans, cibilScore, requiredLoanAmount, loanPurpose, loanType, tenureYears, hasAsset, assetType, assetValue: collateralValue,
        eligibleEMI,
        status: 'Rejected',
        rejectionReason: 'Failed FOIR (50% rule) at all banks, and provided collateral was insufficient.'
      });
      await application.save();
      return res.json({ status: 'Rejected', reason: application.rejectionReason });
    }

    const application = new Application({
      user: req.user.id,
      name, age, monthlyIncome, employmentType, existingLoans, cibilScore, requiredLoanAmount, loanPurpose, loanType, tenureYears, hasAsset, assetType, assetValue: collateralValue,
      eligibleEMI,
      status: 'Approved',
      bankOffers: offers
    });
    
    await application.save();

    res.json({
      status: 'Approved',
      eligibleEMI: Math.round(eligibleEMI),
      offers
    });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.getHistory = async (req, res) => {
  try {
    const applications = await Application.find({ user: req.user.id })
      .populate('matchedBanks')
      .sort({ createdAt: -1 });
    res.json(applications);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
