const Course = require("../models/Course");


// ================= ADD COURSE =================

exports.addCourse = async (req, res) => {

    try {

        const userId = req.session.userId;
        const { courseName } = req.body;

        if (!courseName) {
            return res.status(400).json({ message: "Course name required" });
        }

        // prevent duplicate course
        const existing = await Course.findOne({ userId, courseName });

        if (existing) {
            return res.status(400).json({ message: "Course already added" });
        }

        const course = new Course({
            userId,
            courseName
        });

        await course.save();

        res.json({ message: "Course added successfully" });

    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }

};


// ================= GET COURSES =================

exports.getCourses = async (req, res) => {

    try {

        const userId = req.session.userId;

        const courses = await Course.find({ userId });

        res.json(courses);

    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }

};

// ================= UPDATE COURSES =================

exports.updateCourse = async (req, res) => {

    try {

        const { courseName } = req.body;

        const updated = await Course.findOneAndUpdate(
            { _id: req.params.id, userId: req.session.userId },
            { courseName },
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({ message: "Course not found" });
        }

        res.json({ message: "Course updated successfully" });

    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }

};


// ================= DELETE COURSE =================

exports.deleteCourse = async (req, res) => {

    try {

        const userId = req.session.userId;

        const course = await Course.findOneAndDelete({
            _id: req.params.id,
            userId: userId
        });

        if (!course) {
            return res.status(404).json({ message: "Course not found or unauthorized" });
        }

        res.json({ message: "Course removed successfully" });

    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }

};