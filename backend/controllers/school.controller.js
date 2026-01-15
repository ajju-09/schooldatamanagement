import asyncHandler from "express-async-handler";
import { School } from "../models/school.model.js";
import assignJwtToken from "../utils/jwtToken.js";

// @desc School registration
// @route POST /api/v1/school/register
// @access public route
const schoolRegistration = asyncHandler(async (req, res) => {
  const { uid, schoolname, email, password, schooltype, address, imageUrl } = req.body;
  if (!uid || !schoolname) {
    return res.status(400).json({ message: "uid and school Name required" });
  }

  if (!email || !password || !schooltype) {
    return res.status(400).json({ message: "Email and password required" });
  }

  if (!address) {
    res.status(400).json({ message: "Please provide address" });
  }

  // check for school exist or not
  const existedUser = await School.findOne({ uid });

  if (existedUser) {
    res.status(200).json({
      message: "This school is already register",
      success: false,
    });
  }

  // Call upload image and extrace image url from it
  // const imageData = uploadImageToCloudinary(req.file.path);
  // console.log(imageData);

  // create new school
  const newSchool = await School.create({
    uid,
    schoolname,
    email,
    password,
    schooltype,
    address,
    avatar: imageUrl
  });

  if (newSchool) {
    const dataPayload = {
      id: newSchool._id,
      schoolName: newSchool.schoolname,
    };

    // generate token for client
    const schoolToken = assignJwtToken(dataPayload);
    res
      .status(200)
      .json({ message: "School register successfully", token: schoolToken });
  }

  res.status(200).json({ message: "Already existed user", existedUser });
});

// @desc School Login
// @route POST /api/v1/school/login
// @access public route
const schoolLogin = asyncHandler(async (req, res) => {
  const { identifier, password } = req.body;

  if (!identifier || !password) {
    return res.status(401).json({ message: "All feilds are required", success: false });
  }

  const school = await School.findOne({
    $or: [
      { uid: !isNaN(identifier) ? Number(identifier) : null },
      { email: identifier.toLowerCase },
    ],
  });

  if (!school) {
    return res.status(401).json({ message: "School is not registered", success: false });
  }

  if (school && (await school.comparePassword(password))) {
    const dataPayload = {
      id: school._id,
      schoolName: school.schoolname,
    };

    // generate token for client
    const schoolToken = assignJwtToken(dataPayload);

    res.status(200).json({
      message: "School login successfully",
      token: schoolToken,
      success: true
    });
  } else {
    return res.status(400).json({ message: "Password is in Correct", success: false });
  }
});

// @desc Profile
// @route GET /api/v1/school/profile
// @access private route
const schoolProfile = asyncHandler(async (req, res) => {
  const schoolId = req.school.id; // id comming from middleware

  const schooldata = await School.findById(schoolId);

  if (!schooldata) {
    return res.status(400).json({ message: "School Data not found" });
  }

  res.status(200).json({
    message: "School Data fecth successfully",
    data: {
      uid: schooldata.uid,
      schoolName: schooldata.schoolname,
      email: schooldata.email,
      schoolType: schooldata.schooltype,
      schoolAddress: schooldata.address,
      avatar: schooldata.avatar,
    },
  });
});

// @desc Update
// @route PUT /api/v1/school/update
// @access private route
const updateSchool = asyncHandler(async (req, res) => {
  const schoolId = req.school.id; // id comming from middleware

  const updatedData = await School.findByIdAndUpdate(
    schoolId,
    { $set: req.body },
    { new: true }
  ).select("-password");

  if (updatedData) {
    res
      .status(200)
      .json({ message: "School Data updated successfully", data: updatedData });
  }
});

// @desc Delete
// @route DELETE /api/v1/school/delete
// @access private route
const deleteSchool = asyncHandler(async (req, res) => {
  const schoolId = req.school.id; // id comming from middleware
  console.log(schoolId);

  const deletedSchool = await School.findByIdAndDelete(schoolId);

  if (deletedSchool) {
    res.status(200).json({
      message: "School Delete successfully",
      schoolName: req.school.schoolName,
    });
  }
});

export {
  schoolRegistration,
  schoolLogin,
  schoolProfile,
  updateSchool,
  deleteSchool,
};
