const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register User
exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    // 1. Check if user exists
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: "User already exists" });

    // 2. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // 3. Create user (Schema defaults for nutrition will be applied automatically)
    user = new User({ name, email, password: hashedPassword });
    await user.save();

    // 4. Create Token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '24h' });
    
    // 5. Return Token + Full User Data (including nutrition for Dashboard)
    res.json({ 
      token, 
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email,
        nutrition: user.nutrition, // This ensures the 1485 kcal shows up
        ironStatus: user.ironStatus,
        age: user.age,
        city: user.city,
        lifestyle: user.lifestyle,
        focus: user.focus
      } 
    });
  } catch (err) { 
    console.error(err);
    res.status(500).send("Server Error during registration"); 
  }
};

// Login User
exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    // 1. Find user
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Invalid Credentials" });

    // 2. Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid Credentials" });

    // 3. Create Token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '24h' });
    
    // 4. Return Full User Data
    res.json({ 
      token, 
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email,
        nutrition: user.nutrition,
        ironStatus: user.ironStatus,
        age: user.age,
        city: user.city,
        lifestyle: user.lifestyle,
        focus: user.focus
      } 
    });
  } catch (err) { 
    console.error(err);
    res.status(500).send("Server Error during login"); 
  }
};

// Get Profile (For persistent login)
exports.getProfile = async (req, res) => {
  try {
    // Fetch full user data but exclude the password string
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) { 
    res.status(500).send("Server Error fetching profile"); 
  }
};

// Update Profile
exports.updateProfile = async (req, res) => {
  const { age, city, lifestyle, focus } = req.body;
  try {
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: { age, city, lifestyle, focus } },
      { new: true }
    ).select('-password');
    
    if (!user) return res.status(404).json({ msg: "User not found" });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error updating profile");
  }
};