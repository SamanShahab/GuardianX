import bcrypt from "bcryptjs";
import User from "../models/User.js";

const publicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  isActive: user.isActive,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

export async function getMyAccount(req, res) {
  res.json({ user: publicUser(req.user) });
}

export async function updateMyAccount(req, res, next) {
  try {
    const name = String(req.body.name || "").trim();
    if (name.length < 2 || name.length > 80) {
      return res.status(400).json({ message: "Name must be between 2 and 80 characters." });
    }
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: { name } },
      { new: true, runValidators: true }
    );
    res.json({ message: "Profile updated successfully.", user: publicUser(user) });
  } catch (error) { next(error); }
}

export async function changeMyPassword(req, res, next) {
  try {
    const currentPassword = String(req.body.currentPassword || "");
    const newPassword = String(req.body.newPassword || "");
    if (newPassword.length < 8 || newPassword.length > 128) {
      return res.status(400).json({ message: "New password must be between 8 and 128 characters." });
    }
    const user = await User.findById(req.user.id).select("+passwordHash");
    if (!user || !(await bcrypt.compare(currentPassword, user.passwordHash))) {
      return res.status(400).json({ message: "Current password is incorrect." });
    }
    user.passwordHash = await bcrypt.hash(newPassword, 12);
    await user.save();
    res.json({ message: "Password changed. Please sign in again." });
  } catch (error) { next(error); }
}
