const express = require("express");
const router = express.Router();
const User = require("../models/User");

const authController = require("../controllers/authController");

router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/logout", authController.logout);
router.get("/session", async (req, res) => {

    console.log("SESSION DATA:", req.session);

    if (!req.session.userId) {
        return res.json({ loggedIn: false });
    }

    try {
        const user = await User.findById(req.session.userId).select("name email");

        return res.json({
            loggedIn: true,
            user
        });

    } catch (err) {
        return res.status(500).json({ message: "Server error" });
    }

});

module.exports = router;