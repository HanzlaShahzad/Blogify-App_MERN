import express from 'express'
import multer from "multer"
const router = express.Router();
import path from "path"
import Blog from "../models/blog.js";
import { fileURLToPath } from "url";
import { validateToken } from '../services/authentication.js';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storage = multer.diskStorage({
  destination: (req, res, cb) => {
    cb(null, path.join(__dirname, "../public/uploads"));
  },
  filename: (req, file, cb) => {
    const name = `${Date.now()}-${file.originalname}`
    cb(null, name)
  }
});

const uploads = multer({ storage: storage });

router.post(
  '/new-blog',
  validateToken,
  uploads.single('coverImage'),
  async (req, res) => {
    try {
      if (!req.user) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      if (!req.file) {
        return res.status(400).json({ message: "Cover image is required" });
      }

      const { title, body } = req.body;

      const newBlog = await Blog.create({
        title,
        body,
        createdBy: req.user._id,
        coverImage: `/uploads/${req.file.filename}`,
      });

      return res.status(201).json({ newBlog });
    } catch (error) {
      console.log('error', error);
      return res.status(500).json({ error: error.message });
    }
  }
);

export default router;