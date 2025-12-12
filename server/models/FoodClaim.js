import mongoose from 'mongoose';

const foodClaimSchema = new mongoose.Schema({
  donationId: { type: mongoose.Schema.Types.ObjectId, ref: 'FoodDonationForm', required: true },
  requesterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  requestedAt: { type: Date, default: Date.now }
});

// Avoid OverwriteModelError
const FoodClaim = mongoose.models.FoodClaim || mongoose.model('FoodClaim', foodClaimSchema);

export default FoodClaim;
