import mongoose from "mongoose";
import bcrypt from "bcrypt";

const schoolSchema = new mongoose.Schema(
  {
    uid: {
      type: Number,
      required: [true, "UID number is required"],
      unique: [true, "UDISE number should be unique"],
    },
    schoolname: {
      type: String,
      required: [true, "School Name is required"],
      trim: true,
      uppercase: true,
    },
    email: {
      type: String,
      required: true,
      unique: [true, "Email should be unique"],
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter valid emial id"],
    },
    password: {
      type: String,
      required: true,
      minLength: [5, "Password should be min 5 character"],
    },
    schooltype: {
      type: String,
      enum: {
        values: ["private", "government", "semi-govenment"],
        message: "School type must be private, government or semi-government",
      },
      required: true,
      lowercase: true,
      default: "private",
    },
    address: {
      type: String,
      required: true,
      lowercase: true,
      maxLength: [200, "Address should be less than 200 character"],
    },
    avatar: {
      type: String,
      default: "avatar_image.png",
    },
  },
  {
    timestamps: true,
  }
);

schoolSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }

  this.password = await bcrypt.hash(this.password, 12);
});

schoolSchema.methods.comparePassword = async function (enterdPassword) {
  return await bcrypt.compare(enterdPassword, this.password);
};

export const School = mongoose.models.Schools || mongoose.model("Schools", schoolSchema);
