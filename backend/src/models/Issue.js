import mongoose from "mongoose";

const issueSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    description: {
      type: String
    },
    category: {
      type: String
    },
    status: {
      type: String,
      default: "Reported"
    },
    imageUrl: {
      type: String
    },
    location: {
      latitude: {
        type: Number,
        required: true
      },
      longitude: {
        type: Number,
        required: true
      }
    },
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
     priority: {
  type: String,
  enum: ["Low", "Medium", "High"],
  default: "Low"
}
  },
  {
    timestamps: true
  },
);

const Issue = mongoose.model("Issue", issueSchema);
export default Issue;
