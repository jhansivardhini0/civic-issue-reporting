import express from "express";
import Issue from "../models/Issue.js"; 
import { reportIssue } from "../controllers/issueController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router(); 
// Report issue with image
router.post(
  "/report",
  authMiddleware,
  upload.single("image"),
  reportIssue
);

router.get("/my", authMiddleware, async (req, res) => {
  try {
    const issues = await Issue.find({ reportedBy: req.user.id })
      .sort({ createdAt: -1 });

    res.json(issues);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
export default router;