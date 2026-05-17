const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const session = require("express-session");
const authRoutes = require("./routes/authRoutes");
const courseRoutes = require("./routes/courseRoutes")

const app = express()
app.use(express.json())


app.use(cors({
    origin: "http://127.0.0.1:5500",
    credentials: true
}));
app.set("trust proxy", 1);

app.use(session({
    secret: "student-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false,
        httpOnly: true,
        sameSite: "lax"
    }
}));

mongoose.connect("mongodb://127.0.0.1:27017/studentSystem")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
