import asyncHandler from "express-async-handler";
import { Student } from "../models/student.model.js";

// @desc Add Student
// @route POST /api/v1/student/addstudent
// @access public route
const addStudent = asyncHandler(async (req, res) => {
  
  const {
    gr_no,
    Name,
    MiddleName,
    LastName,
    Dob,
    Age,
    Gender,
    PhoneNumber,
    Address,
    Class,
    AddmissionDate,
    Image,
    IsVerified = true
  } = req.body;


  if (
    !gr_no ||
    !Name ||
    !MiddleName ||
    !LastName ||
    !Dob ||
    !Age ||
    !Gender ||
    !PhoneNumber ||
    !Address ||
    !Class ||
    !AddmissionDate
  ) {
    res
      .status(400)
      .json({ message: "All feilds are required", success: false });
  }

  // check for GR_No
  const alreadyPresent = await Student.findOne({ gr_no });

  if (alreadyPresent) {
    res
      .status(400)
      .json({ message: "This GrNo is already register", success: false });
  }

  // create new Student
  const newStudent = await Student.create({
    stu_id: req.school.id,
    gr_no: gr_no,
    stu_name: Name,
    stu_middle_name: MiddleName,
    stu_last_name: LastName,
    stu_dob: Dob,
    stu_age: Age,
    stu_gender: Gender,
    stu_phonenumber: PhoneNumber,
    stu_address: Address,
    stu_class: Class,
    stu_addmissiondate: AddmissionDate,
    isVerified: IsVerified
  });

  if (newStudent) {
    res
      .status(200)
      .json({ message: "Student created successfully", success: true });
  }
});

// @desc Get All Student
// @route GET /api/v1/student/getstudent
// @access public route
const getAllStudent = asyncHandler(async (req, res) => {

  const allStudent = await Student.find({stu_id: req.school.id });

  if(!allStudent) {
    res.status(400).json({ message: "No student found ", success: false})
  }

  res.status(200).json({ message: "All student fetch successfully", success: true, student: allStudent}) // it returns and student array

});

export { addStudent, getAllStudent };
