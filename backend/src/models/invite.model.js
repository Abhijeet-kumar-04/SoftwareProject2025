const mongoose = require("mongoose");

const InviteSchema = new mongoose.Schema({
  team: { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true },
  from: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // team leader
  to: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // invited user
  status: { type: String, enum: ["pending", "accepted", "declined"], default: "pending" },
  createdAt: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model("Invite", InviteSchema);