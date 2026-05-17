const express = require("express");
const router = express.Router();

const courseController = require("../controllers/courseController");
const { isAuthenticated } = require("../middleware/authMiddleware");

router.post("/add", isAuthenticated, courseController.addCourse);

router.get("/", isAuthenticated, courseController.getCourses);

router.delete("/:id", isAuthenticated, courseController.deleteCourse);

router.put("/:id", isAuthenticated, courseController.updateCourse);

module.exports = router;