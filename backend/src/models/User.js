import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },
    password: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user"
    },
    gender: {
    type: String,
    enum: ["male", "female"],
    default: "female"
  },
  profileImage: {
    type: String,
    default: ""
  }
  },
  {
    timestamps: true
  }
);

const User = mongoose.model("User", userSchema);
export default User;
