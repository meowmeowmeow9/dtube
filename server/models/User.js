const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { 
    type: String, 
    required: [true, 'Username is required'], 
    unique: true 
  },
  email: { 
    type: String, 
    required: true 
  },
  age: { 
    type: Number, 
    min: 13
  },
  createdAt: { 
    type: Date, 
    default: Date.now() 
  },
  password: {
    type: String,
    required: true
  },
  role: { type: String, enum: ["user","admin"], default: "user" }
});
const User = mongoose.model('User', userSchema);

module.exports = User;