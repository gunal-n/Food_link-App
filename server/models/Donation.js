import mongoose from 'mongoose';

const foodDonationFormSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  foodName: {
    type: String,
    required: true,
    trim: true
  },
  quantity: {
    type: String,
    required: true,
    trim: true
  },
  foodType: {
    type: String,
    enum: ['Cooked', 'Uncooked'],
    required: true
  },
  expiryDate: {
    type: Date,
    required: true
  },
  location: {
    type: String,
    required: true,
    trim: true
  },
  contact: {
    type: String,
    required: true,
    match: /^\d{10}$/
  },
  notes: {
    type: String,
    default: '',
    trim: true
  }
}, {
  timestamps: true
});

const FoodDonationForm = mongoose.model('FoodDonationForm', foodDonationFormSchema);
export default FoodDonationForm;
