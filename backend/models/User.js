const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  nutrition: {
    calories: { current: { type: Number, default: 1485 }, goal: { type: Number, default: 2000 } },
    protein: { current: { type: Number, default: 65 }, goal: { type: Number, default: 80 } },
    carbs: { current: { type: Number, default: 180 }, goal: { type: Number, default: 250 } },
    fats: { current: { type: Number, default: 50 }, goal: { type: Number, default: 70 } }
  },
  ironStatus: { type: String, default: "Low" },
  age: { type: Number, default: 28 },
  city: { type: String, default: 'San Francisco' },
  lifestyle: { type: String, default: 'Working Professional' },
  focus: { type: String, default: 'Energy & Iron Boost' }
});

module.exports = mongoose.model('User', UserSchema);