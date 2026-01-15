import express from "express";
import {
  schoolRegistration,
  schoolLogin,
  schoolProfile,
  updateSchool,
  deleteSchool,
} from "../controllers/school.controller.js";
import authJwt from "../middlewares/authSchool.middleware.js";
import { uploadMiddleware } from "../middlewares/imageUpload.middleware.js";
import uploadImageToCloudinary from "../utils/uploadImage.js";

const router = express.Router();

router.post("/register", schoolRegistration).post("/login", schoolLogin);

router.get("/profile", authJwt, schoolProfile);
router.put("/update", authJwt, updateSchool);
router.delete("/delete", authJwt, deleteSchool);

router.post("/upload", uploadMiddleware, uploadImageToCloudinary);

export default router;
