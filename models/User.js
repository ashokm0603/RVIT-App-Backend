const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  image: { type: String },
  name: { type: String, required: true },
  password: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phoneNo: { type: String, required: true },
  address: { type: String, required: true },
  year: { type: String, required: true },
  semester: { type: String, required: true },
  section: { type: String, required: true },
  branch: { type: String, required: true },
  college: { type: String, required: true },
  roleNo: { type: String, required: true }
});

module.exports = mongoose.model('User', userSchema);
