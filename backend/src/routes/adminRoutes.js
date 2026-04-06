import express from "express";
import { getAllIssues, updateIssueStatus } from "../controllers/adminController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// View all issues
router.get(
  "/issues",
  authMiddleware,
  adminMiddleware,
  getAllIssues
);

// Update issue status
router.put(
  "/issues/:id",
  authMiddleware,
  adminMiddleware,
  updateIssueStatus
);

export default router;
router.get("/hotspots", authMiddleware, async (req, res) => {
  try {
    const issues = await Issue.find();

    const clusters = [];

    issues.forEach(issue => {
      let found = false;

      for (let cluster of clusters) {
        const dist = Math.sqrt(
          Math.pow(issue.location.latitude - cluster.lat, 2) +
          Math.pow(issue.location.longitude - cluster.lng, 2)
        );

        if (dist < 0.01) { // nearby cluster
          cluster.count++;
          cluster.lat = (cluster.lat + issue.location.latitude) / 2;
          cluster.lng = (cluster.lng + issue.location.longitude) / 2;
          found = true;
          break;
        }
      }

      if (!found) {
        clusters.push({
          lat: issue.location.latitude,
          lng: issue.location.longitude,
          count: 1
        });
      }
    });

    res.json(clusters);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});