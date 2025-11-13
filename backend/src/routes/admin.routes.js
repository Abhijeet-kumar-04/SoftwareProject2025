const express = require("express");
const router = express.Router();
const authMw = require("../middleware/auth.middleware");
const Admin = require("../models/admin.model");

// GET /api/admin/is-admin
router.get("/admin/is-admin", authMw, async (req, res) => {
  try {
    const a = await Admin.findOne({ user: req.userId });
    return res.json({ isAdmin: !!a, role: a ? a.role : null });
  } catch (err) {
    console.error("is-admin error:", err);
    return res.status(500).json({ error: "server error" });
  }
});

module.exports = router;