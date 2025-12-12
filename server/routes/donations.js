import express from "express";
import {
  createDonation,
  getAllDonations,
  getAllDonationsByUserId,
  getUserDonationsWithRequests
} from '../controllers/donationsController.js';
import FoodDonationForm from '../models/Donation.js';
import FoodClaim from '../models/FoodClaim.js'; // ✅ Import the model

const router = express.Router();

// Create a new donation
router.post('/', createDonation);

// Get all donations
router.get('/', getAllDonations);

// Get donations posted by a user, including claims
router.get('/user/:userId', getUserDonationsWithRequests);

// 🔥 New route: Handle food request (claim)
router.post('/:donationId/request', async (req, res) => {
  const { donationId } = req.params;
  const { requesterId } = req.body;

  if (!donationId || !requesterId) {
    return res.status(400).json({ error: 'Missing donationId or requesterId' });
  }

  try {
    const newClaim = new FoodClaim({
      donationId,
      requesterId,
    });

    await newClaim.save();

    res.status(201).json({ message: 'Food claim saved successfully' });
  } catch (error) {
    console.error("Error saving food claim:", error);
    res.status(500).json({ error: 'Server error while saving food claim' });
  }
});

// Get donations by user ID (optional)
router.get('/get-user-by-id/:userId', async (req, res) => {
  const { userId } = req.params;
  try {
    const donations = await FoodDonationForm.find({ userId });
    res.status(200).json(donations);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving donations', error });
  }
});

// Get all donations (optional)
router.get('/get-user-by-id', async (req, res) => {
  try {
    const donations = await FoodDonationForm.find({});
    res.status(200).json(donations);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving donations', error });
  }
});

export default router;
