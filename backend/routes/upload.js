import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import crypto from "crypto";

const router = express.Router();

// Create uploads folder if it doesn't exist
const uploadDir = path.join(process.cwd(), "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure where uploaded files are stored
const storage = multer.diskStorage({

  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  filename: (req, file, cb) => {
    const uniqueName =
      crypto.randomUUID() + path.extname(file.originalname).toLowerCase();

    cb(null, uniqueName);
  }

});

// Validate file type and size
const upload = multer({

  storage: storage,

  limits: {
    fileSize: 50 * 1024 * 1024
  },

  fileFilter: (req, file, cb) => {

    const extension =
      path.extname(file.originalname).toLowerCase();

    if (
      file.mimetype === "application/pdf" &&
      extension === ".pdf"
    ) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed."));
    }

  }

});

// Upload endpoint
router.post("/", upload.single("document"), (req, res) => {

  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "Please select a PDF file."
    });
  }

  res.status(201).json({

    success: true,

    message: "PDF uploaded successfully!",

    document: {
      originalName: req.file.originalname,
      filename: req.file.filename,
      size: req.file.size
    }

  });

});

export default router;