import FoodDonationForm from '../models/Donation.js';
// import FoodRequest from '../models/FoodRequest.js';
import mongoose from "mongoose";
import FoodClaim from '../models/FoodClaim.js';

// Create a donation
export const createDonation = async (req, res) => {
  try {
    const {
      userId,
      foodName,
      quantity,
      foodType,
      expiryDate,
      location,
      contact,
      notes
    } = req.body;

    if (!userId) {
      return res.status(400).json({ error: 'Missing userId in request' });
    }

    const donation = new FoodDonationForm({
      userId,
      foodName,
      quantity,
      foodType,
      expiryDate,
      location,
      contact,
      notes
    });

    await donation.save();
    res.status(201).json(donation);
  } catch (err) {
    console.error('Donation error:', err);
    res.status(500).json({ error: 'Failed to create donation' });
  }
};

// Get all donations (e.g., admin or public feed)
export const getAllDonations = async (req, res) => {
  try {
    const donations = await FoodDonationForm.find()
      .populate('userId', '-password')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: donations.length,
      data: donations
    });
  } catch (error) {
    console.error('Error fetching donations:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error. Unable to fetch donations.',
      error: error.message
    });
  }
};

// Get donations NOT created by current user
export const getAllDonationsByUserId = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ error: 'Invalid userId format' });
    }

    const donations = await FoodDonationForm.find({ userId: { $ne: userId } }).sort({ createdAt: -1 });

    const transformedDonations = donations.map(donation => ({
      id: donation._id,
      foodName: donation.foodName,
      quantity: donation.quantity,
      type: donation.foodType.toLowerCase(),
      expiryTime: donation.expiryDate,
      location: donation.location,
      contactInfo: donation.contact,
      photo: '', // Placeholder for future image support
    }));

    res.status(200).json(transformedDonations);
  } catch (err) {
    console.error('Error fetching donations:', err);
    res.status(500).json({ error: 'Failed to fetch donations' });
  }
};

// ✅ New: Get donations posted BY the current user along with food requests
export const getUserDonationsWithRequests = async (req, res) => {
  try {
    const { userId } = req.params;

    // Validate userId
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ error: 'Invalid userId format' });
    }

    // 1. Get all donations by the current user
    const userDonations = await FoodDonationForm.find({ userId }).sort({ createdAt: -1 });

    // 2. Extract all donationIds
    const donationIds = userDonations.map(d => d._id);

    if (donationIds.length === 0) {
      return res.status(404).json({ error: 'No donations found for this user' });
    }

    // 3. Find all claims for those donations, and populate requester details
    const claims = await FoodClaim.find({ donationId: { $in: donationIds }, requesterId: { $ne: null } })
      .populate('requesterId', 'name contact')
      .sort({ requestedAt: -1 });

    // 4. Group requests by donationId
    const requestsByDonation = {};
    claims.forEach(claim => {
      const donationIdStr = claim.donationId.toString();
      if (!requestsByDonation[donationIdStr]) {
        requestsByDonation[donationIdStr] = [];
      }
      requestsByDonation[donationIdStr].push(claim);
    });

    // 5. Build enriched donation list with their respective requests
    const enrichedDonations = userDonations.map(donation => {
      const donationIdStr = donation._id.toString();
      const requests = requestsByDonation[donationIdStr] || [];

      return {
        _id: donation._id,
        userId: donation.userId,
        foodName: donation.foodName,
        quantity: donation.quantity,
        foodType: donation.foodType,
        expiryDate: donation.expiryDate,
        location: donation.location,
        contact: donation.contact,
        notes: donation.notes,
        createdAt: donation.createdAt,
        updatedAt: donation.updatedAt,
        requests,
      };
    });
    console.log(requestsByDonation)
    console.log(enrichedDonations);

    res.status(200).json(enrichedDonations);
  } catch (error) {
    console.error('Error fetching user donations with requests:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};