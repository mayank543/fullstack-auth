import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { createToken } from "../utils/jwt.js";

// sending tokens to frontend
function sendToken(res, user) {
  const token = createToken(user._id);

  res.cookie("token", token, {
    httpsOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  return res.json({
    id: user._id,
    name: user.name,
    email: user.email,
  });
}
//signup
export async function signup(req, res) {
  try {
    const { email, name, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ error: "Email is already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });

    return sendToken(res, user);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

//login
export async function login(req, res) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "Invalid email" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: " wrong password" });

    return sendToken(res, user);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

//logout
export async function logout(req, res) {
  res.clearCookie("token");
  return res.json({ message: "logged out" });
}

export async function me(req, res) {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) return res.status(404).json({ error: "User not found" });
    return res.json(user);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
