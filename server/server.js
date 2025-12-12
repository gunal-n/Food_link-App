import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';

// Load environment variables
dotenv.config();
const app = express();

// Import routes
import authRoutes from './routes/auth.js';
import donationRoutes from './routes/donations.js';
import userRoutes from './routes/users.js';
import foodClaimRoutes from './routes/foodclaim.js'; // ✅ updated import

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/users', userRoutes);
app.use('/api/claims', foodClaimRoutes); // ✅ updated path

// Health check route
app.get('/', (req, res) => {
  res.send('🚀 Server is running!');
});

// Connect to MongoDB and start server
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log("✅ MongoDB connected");
  app.listen(process.env.PORT || 5000, () => {
    console.log(`🚀 Server running on port ${process.env.PORT || 5000}`);
  });
})
.catch(err => {
  console.error("❌ MongoDB connection failed:", err);
});
