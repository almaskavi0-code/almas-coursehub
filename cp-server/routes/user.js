const express = require("express");
const { protect } = require("../middleware/auth");
const User = require("../models/User");

const router = express.Router();

router.get("/me", protect, (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});

router.get("/my-courses", protect, async (req, res) => {
  try {
    console.log("MY-COURSES: user id =", req.user && req.user._id);

    const user = await User.findById(req.user._id).populate("enrolledCourses");

    console.log(
      "MY-COURSES: loaded user?",
      !!user,
      "courses count",
      user && user.enrolledCourses && user.enrolledCourses.length
    );

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    res.json({
      success: true,
      courses: user.enrolledCourses || [],
    });
  } catch (err) {
    console.error("MY-COURSES ERROR:", err);
    res
      .status(500)
      .json({ success: false, message: err.message || "Server error" });
  }
});

module.exports = router;
