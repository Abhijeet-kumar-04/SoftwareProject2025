const Admin = require("../models/admin.model");

module.exports = async (req, res, next) => {
  try {
    const admin = await Admin.findOne({ user: req.userId });
    if (!admin) {
      return res.status(403).json({ error: "Not authorized - Admin access required" });
    }
    if (admin.role !== "admin" && admin.role !== "superadmin") {
      return res.status(403).json({ error: "Insufficient permissions" });
    }
    req.admin = admin;
    next();
  } catch (err) {
    console.error("Admin middleware error:", err);
    res.status(500).json({ error: err.message });
  }
};