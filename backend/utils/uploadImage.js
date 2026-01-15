import cloudinary from "../utils/cloudinary.js";
import asyncHandler from "express-async-handler";

const uploadImageToCloudinary = asyncHandler(async (req, res) => {
  // check for server connect to cloudinary or not
  await cloudinary.api.ping((err, result) => {
    if (err) {
      console.log("Ping failed", err);
    } else {
      console.log("Ping Successful", result);
    }
  });

  cloudinary.uploader.upload(req.file.path, (err, result) => {
    if (err) {
      console.log("Error in uploading image to Cloudinary0", err.message);
      return res.status(400).json({
        message: "Error in uploading image to cloudinary",
        success: false,
        err: err.message,
      });
    }
    res.status(200).json({
      message: "Image uploaded to Cloudinary successfully",
      success: true,
      data: {
        url: result.url,
        filename: result.original_filename,
        imagepublicid: result.public_id,
      },
    });
  });
});

export default uploadImageToCloudinary;
