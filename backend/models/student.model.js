import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    stu_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Schools",
      required: true,
    },
    gr_no: {
      type: Number,
      required: true,
      unique: true,
    },
    stu_name: {
      type: String,
      required: true,
    },
    stu_middle_name: {
      type: String,
      required: true,
    },
    stu_last_name: {
      type: String,
      required: true,
    },
    stu_dob: {
      type: Date,
      required: true,
    },
    stu_age: {
      type: Number,
      required: true,
    },
    stu_gender: {
      type: String,
      enum: {
        values: ["boy", "girl"],
      },
      required: true,
    },
    stu_phonenumber: {
      type: Number,
      required: true,
    },
    stu_address: {
      type: String,
      required: true,
      maxLength: 200,
    },
    stu_class: {
      type: Number,
      required: true,
    },
    stu_addmissiondate: {
      type: Date,
      required: true,
    },
    stu_img: {
      type: String,
      default: "stu_image",
    },
    isVerified: {
      type: Boolean,
      default: true,
      required: true
    }
  },
  {
    timestamps: true,
  }
);

export const Student =
  mongoose.models.Students || mongoose.model("Students", studentSchema);
