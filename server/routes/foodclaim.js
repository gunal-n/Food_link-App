import express from 'express';
import FoodClaim from '../models/FoodClaim.js'; // Make sure file name and casing match exactly

const router = express.Router();

// POST /api/foodclaim
router.post('/', async (req, res) => {
  const { donationId, requesterId } = req.body;

  if (!donationId || !requesterId) {
    return res.status(400).json({ error: 'Missing donationId or requesterId' });
  }

  try {
    const newClaim = new FoodClaim({ donationId, requesterId });
    await newClaim.save();
    res.status(201).json({ message: 'Claim saved successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error while saving claim' });
  }
});

export default router;


