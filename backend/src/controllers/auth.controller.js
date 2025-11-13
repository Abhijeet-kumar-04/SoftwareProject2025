const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const Team = require("../models/team.model");

const JWT_SECRET = process.env.JWT_SECRET || "change_this_secret";
const COOKIE_NAME = "auth_token";

exports.signup = async (req, res) => {
  try {
    const { name, email, password, teamName } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ error: "Email already used" });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = new User({ name, email, passwordHash });
    await user.save();

    // Create team if provided
    let team = null;
    if (teamName) {
      team = new Team({
        name: teamName,
        leader: user._id, // Set user as team leader
        members: [
          {
            user: user._id,
            name: user.name,
            email: user.email,
          },
        ],
      });
      await team.save();
      user.team = team._id;
      await user.save();
    }

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "7d" });
    res.cookie(COOKIE_NAME, token, { httpOnly: true, sameSite: "lax", maxAge: 7 * 24 * 60 * 60 * 1000 });

    const populatedUser = await User.findById(user._id).select("-passwordHash").populate("team");
    res.status(201).json({ user: populatedUser.toObject() });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Missing fields" });

    const user = await User.findOne({ email }).populate("team");
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const ok = await user.comparePassword(password);
    if (!ok) return res.status(401).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "7d" });
    res.cookie(COOKIE_NAME, token, { httpOnly: true, sameSite: "lax", maxAge: 7 * 24 * 60 * 60 * 1000 });

    const userObj = user.toObject();
    delete userObj.passwordHash;
    res.json({ user: userObj });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.me = async (req, res) => {
  try {
    const userId = req.userId;
    if (!userId) return res.json({ user: null });
    const user = await User.findById(userId).select("-passwordHash").populate("team");
    res.json({ user: user ? user.toObject() : null });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.logout = async (req, res) => {
  res.clearCookie(COOKIE_NAME);
  res.json({ ok: true });
};