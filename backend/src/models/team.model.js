const mongoose = require("mongoose");

const TeamSchema = new mongoose.Schema({
  name: { type: String, required: true },
  leader: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  members: [
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      name: String,
      email: String,
    },
  ],
  progress: { type: Number, default: 0 }, // percentage
}, { timestamps: true });

TeamSchema.virtual("size").get(function () {
  return (this.members || []).length;
});

module.exports = mongoose.model("Team", TeamSchema);