const User = require("../models/user.model");
const Team = require("../models/team.model");
const Invite = require("../models/invite.model");

exports.sendInvite = async (req, res) => {
  try {
    const userId = req.userId;
    const { teamId, userEmail } = req.body;

    if (!teamId || !userEmail) {
      return res.status(400).json({ error: "Missing fields" });
    }

    // Find team
    const team = await Team.findById(teamId);
    if (!team) return res.status(404).json({ error: "Team not found" });

    // Check if user is team leader
    if (team.leader.toString() !== userId) {
      return res.status(403).json({ error: "Only team leader can invite" });
    }

    // Check team size
    if (team.members.length >= 5) {
      return res.status(400).json({ error: "Team is at max capacity (5 members)" });
    }

    // Find target user
    const targetUser = await User.findOne({ email: userEmail });
    if (!targetUser) {
      return res.status(404).json({ error: "User not found" });
    }

    // Check if already in team
    const alreadyMember = team.members.some(m => m.user?.toString() === targetUser._id.toString());
    if (alreadyMember) {
      return res.status(400).json({ error: "User already in team" });
    }

    // Check if invite already sent
    const existingInvite = await Invite.findOne({
      team: teamId,
      to: targetUser._id,
      status: "pending",
    });
    if (existingInvite) {
      return res.status(400).json({ error: "Invite already sent" });
    }

    // Create invite
    const invite = new Invite({
      team: teamId,
      from: userId,
      to: targetUser._id,
    });
    await invite.save();

    res.json({ ok: true, invite });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.getMyInvites = async (req, res) => {
  try {
    const userId = req.userId;
    const invites = await Invite.find({ to: userId, status: "pending" })
      .populate("team")
      .populate("from", "name email")
      .sort({ createdAt: -1 });
    res.json({ invites });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.acceptInvite = async (req, res) => {
  try {
    const userId = req.userId;
    const { inviteId } = req.body;

    const invite = await Invite.findById(inviteId);
    if (!invite) return res.status(404).json({ error: "Invite not found" });

    if (invite.to.toString() !== userId) {
      return res.status(403).json({ error: "Not authorized" });
    }

    if (invite.status !== "pending") {
      return res.status(400).json({ error: "Invite already processed" });
    }

    // Add user to team
    const team = await Team.findById(invite.team);
    const user = await User.findById(userId);

    team.members.push({
      user: userId,
      name: user.name,
      email: user.email,
    });
    user.team = team._id;

    invite.status = "accepted";

    await Promise.all([team.save(), user.save(), invite.save()]);

    res.json({ ok: true, team });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.declineInvite = async (req, res) => {
  try {
    const userId = req.userId;
    const { inviteId } = req.body;

    const invite = await Invite.findById(inviteId);
    if (!invite) return res.status(404).json({ error: "Invite not found" });

    if (invite.to.toString() !== userId) {
      return res.status(403).json({ error: "Not authorized" });
    }

    invite.status = "declined";
    await invite.save();

    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};