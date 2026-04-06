import Issue from "../models/Issue.js";

// Get all issues (Admin)
export const getAllIssues = async (req, res) => {
  try {
    const issues = await Issue.find()
      .populate("reportedBy", "name email")
      .sort({ createdAt: -1 });

    res.json(issues);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update issue status (Admin)
export const updateIssueStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const issue = await Issue.findById(req.params.id);
    if (!issue) {
      return res.status(404).json({ message: "Issue not found" });
    }

    issue.status = status;
    await issue.save();

    res.json({
      message: "Issue status updated successfully ✅",
      issue
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
