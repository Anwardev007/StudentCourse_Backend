const User = require("../models/User");
const bcrypt = require("bcryptjs");


// ================= REGISTER =================

exports.register = async (req, res) => {

try {

const { name, email, password, gender, department } = req.body;

if (!name || !email || !password || !gender || !department) {
return res.status(400).json({ message: "All fields are required" });
}

const existingUser = await User.findOne({ email });

if (existingUser) {
return res.status(400).json({ message: "Email already exists" });
}

const hashedPassword = await bcrypt.hash(password, 10);

const user = new User({
name,
email,
password: hashedPassword,
gender,
department
});

await user.save();

res.json({ message: "User registered successfully" });

} catch (err) {
res.status(500).json({ message: "Server error" });
}

};


// ================= LOGIN =================

exports.login = async (req, res) => {

try {

const { email, password } = req.body;

const user = await User.findOne({ email });

if (!user) {
return res.status(400).json({ message: "User not found" });
}

const isMatch = await bcrypt.compare(password, user.password);

if (!isMatch) {
return res.status(400).json({ message: "Invalid password" });
}

req.session.userId = user._id;

req.session.save(() => {
    res.json({ message: "Login successful" });
});

} catch (err) {
res.status(500).json({ message: "Server error" });
}

};


// ================= LOGOUT =================

exports.logout = (req, res) => {

req.session.destroy(() => {
res.json({ message: "Logged out successfully" });
});

};