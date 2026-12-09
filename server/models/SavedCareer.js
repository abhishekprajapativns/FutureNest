const mongoose = require("mongoose");

// One saved career of one user
const savedCareerSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  careerId: { type: Number, required: true }, // the id of the career, like 7
  createdAt: { type: Date, default: Date.now },
});

// One user can save the same career only once
savedCareerSchema.index({ user: 1, careerId: 1 }, { unique: true });

module.exports = mongoose.model("SavedCareer", savedCareerSchema);