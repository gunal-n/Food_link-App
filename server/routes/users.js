import express from 'express';
import { register } from '../controllers/authController.js';

const router = express.Router();

// Delegate the logic to controller
router.post('/', register);

export default router;
