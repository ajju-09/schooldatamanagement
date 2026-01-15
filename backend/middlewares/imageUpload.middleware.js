import multer from "multer";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

// Accept only image files
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    console.log('File Type Yes its an image')
    cb(null, true);
  } else {
    console.log('Only image files are allowed!')
    cb(new Error("Only image file are allowed!"), false);
  }
};

const upload = multer({ storage: storage, fileFilter: fileFilter, limits: {
  fileSize: 1 * 1024 * 1024, // 1 MB
} });

export const uploadMiddleware = upload.single('image');
