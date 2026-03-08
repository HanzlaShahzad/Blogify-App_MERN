//Imports
import express from "express";
const app = express();
import path from "path";
import userRouter from "./router/user.js";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import checkForAuth from "./middlewares/checkAuth.js";
import { fileURLToPath } from "url";
import User from "./models/user.js";
import cors from "cors";
import blogRouter from './router/blog.js'
import Blog from "./models/blog.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//Middlewares
app.use(cors());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use("/assets", express.static(path.join(__dirname, "public/assets")));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser())
app.use(checkForAuth("token"));
app.use('/user', userRouter);
app.use('/blog', blogRouter);

//Routes
app.get("/", (req, res) => {
  res.json({
    user: req.user,
  });
});

app.get('/getuser', async (req, res) => {
  const user = await User.find({});
  return res.json({ user });
});

app.get('/blog/get-blog', async (req, res) => {
  const blog = await Blog.find({});
  return res.json({ blog });
});

//Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/blogify")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

//PORT
const PORT = 8000;
app.listen(PORT, () => console.log("Port run seuccessfully at", PORT));