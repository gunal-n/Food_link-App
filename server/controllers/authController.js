import User from "../models/user.js";

// Register a new user
export const register = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: 'User already exists' });
    }

    // Create and save new user
    const newUser = new User({ name, email, password });
    await newUser.save();

    res.status(201).json({ msg: 'User created' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Login user
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: 'Invalid email or password' });
    }

    // Compare plain password
    if (user.password !== password) {
      return res.status(400).json({ msg: 'Invalid email or password' });
    }

    // Success
    res.json({ msg: 'Login successful', user: { id: user._id, email: user.email } });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
