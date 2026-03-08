import express from "express";
const router = express.Router();
import User from "../models/user.js";

router.get('/signin', async (req, res) => {
  const user = await User.find({});
  console.log(user)
  res.json({ user });
});

router.get("/signup", async (req, res) => {
  const user = await User.find({});
  res.json(user);
});

router.post('/signup', async (req, res) => {
  const { fullName, email, password } = req.body;
  const user = await User.find({})
  await User.create({
    fullName: fullName,
    email: email,
    password: password,
  });

  res.json({ user })
});

router.post('/signin', async (req, res) => {
  try {
    console.log(req.body)
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(500).json({ msg: 'User not found' })
    const token = await User.matchPasswordAndGenerateToken(email, password);
    console.log(user, token)
    if (!token) return res.status(500).json({ message: 'invaled user name or password' });
    return res.status(200).json({ user, token });
  } catch (error) {
    return res.status(400).json({ error: error });
  }
});

router.get('/logout', (req, res) => {
  return res.clearCookie('token').redirect('/')
});


export default router;