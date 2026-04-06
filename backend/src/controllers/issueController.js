import Issue from "../models/Issue.js";
function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth radius in km

  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) *
    Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) *
    Math.sin(dLon / 2);

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}


/* SIMPLE TEXT SIMILARITY */
function isSimilar(desc1, desc2) {
  if (!desc1 || !desc2) return false;

  const words1 = desc1.toLowerCase().split(" ");
  const words2 = desc2.toLowerCase().split(" ");

  let matchCount = 0;

  words1.forEach(word => {
    if (words2.includes(word)) matchCount++;
  });

  const similarity = matchCount / words1.length;

  return similarity > 0.5; // threshold
}
// Simple auto-description logic (placeholder)
function autoDescribe() {
  return "Issue detected near public area. Immediate attention required.";
}
function predictPriority(category, description) {
  const text = (description || "").toLowerCase();
  const cat = (category || "").toLowerCase();

  // HIGH PRIORITY
  if (
    text.includes("overflow") ||
    text.includes("severe") ||
    text.includes("danger") ||
    (cat === "garbage" && text.includes("overflow")) ||
    (cat === "water" && text.includes("leak"))
  ) {
    return "High";
  }

  // MEDIUM PRIORITY
  if (
    text.includes("pothole") ||
    text.includes("damage") ||
    cat === "road"
  ) {
    return "Medium";
  }

  // DEFAULT
  return "Low";
}
export const reportIssue = async (req, res) => {
  try {
    const { title, description, latitude, longitude, category } = req.body;
    

    if (!title || !latitude || !longitude) {
      return res.status(400).json({ message: "Required fields missing" });
    }
for (let issue of existingIssues) {

  const distance = getDistance(
    latitude,
    longitude,
    issue.location.latitude,
    issue.location.longitude
  );

  const similarText = isSimilar(description, issue.description);

  if (distance < 0.1 && similarText) { // 0.1 km = 100 meters
    return res.status(400).json({
      message: "Duplicate issue detected near this location ⚠️"
    });
  }
}
    // Use auto description if not provided
    const finalDescription = description || autoDescribe();
    const autoPriority = predictPriority(category, description);
    const issue = await Issue.create({
      title,
      description: finalDescription,
      category,
      priority: autoPriority,
      imageUrl: req.file ? req.file.path : null,
      location: {
        latitude,
        longitude
      },
      reportedBy: req.user.id
    });

    res.status(201).json({
      message: "Issue reported successfully with image ✅",
      issue
    });
    const existingIssues = await Issue.find({
  category: category
}).sort({ createdAt: -1 }).limit(20);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
