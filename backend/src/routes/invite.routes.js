const express = require("express");
const router = express.Router();
const authMw = require("../middleware/auth.middleware");
const inviteController = require("../controllers/invite.controller");

router.post("/invite/send", authMw, inviteController.sendInvite);
router.get("/invite/my-invites", authMw, inviteController.getMyInvites);
router.post("/invite/accept", authMw, inviteController.acceptInvite);
router.post("/invite/decline", authMw, inviteController.declineInvite);

module.exports = router;