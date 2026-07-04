import mongoose from "mongoose";

const SignUpSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },

    contact: {
      type: String,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    isActive: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
    permissions: {
      type: [String],
      default: [],
    },
    accessNote: { type: String, default: "" }, //optional

    // OPTIONAL: If you want DB-based blocking
    failedAttempts: {
      type: Number,
      default: 0,
    },

    isBlocked: {
      type: Boolean,
      default: false,
    },

    blockUntil: {
      type: Date,
      default: null,
    },
    assignedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "signup",
      default: null,
    },
  },
  { timestamps: true },
);

const SignUp = mongoose.models.signup || mongoose.model("signup", SignUpSchema);

export default SignUp;
