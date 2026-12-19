import { Router } from "express";
import User from "../models/User.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth, requireAdmin);

router.get("/summary", async (_req, res, next) => {
  try {
    const [users, admins, active, inactive, recentUsers] = await Promise.all([
      User.countDocuments({ role: "user" }),
      User.countDocuments({ role: "admin" }),
      User.countDocuments({ isActive: true }),
      User.countDocuments({ isActive: false }),
      User.find().select("name email role isActive createdAt").sort({ createdAt: -1 }).limit(5).lean(),
    ]);
    res.json({ users, admins, active, inactive, total: users + admins, recentUsers });
  } catch (error) { next(error); }
});

router.get("/users", async (req, res, next) => {
  try {
    const search = String(req.query.search || "").trim();
    const filter = search ? {
      $or: [
        { name: { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } },
        { email: { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } },
      ],
    } : {};
    const users = await User.find(filter).select("name email role isActive createdAt updatedAt").sort({ createdAt: -1 }).limit(500).lean();
    res.json({ users });
  } catch (error) { next(error); }
});

router.patch("/users/:id/status", async (req, res, next) => {
  try {
    const isActive = req.body.isActive;
    if (typeof isActive !== "boolean") return res.status(400).json({ message: "A valid account status is required." });
    if (String(req.params.id) === String(req.user.id)) return res.status(400).json({ message: "You cannot change your own account status." });
    const target = await User.findById(req.params.id);
    if (!target) return res.status(404).json({ message: "Account not found." });
    if (!isActive && target.role === "admin" && await User.countDocuments({ role: "admin", isActive: true }) <= 1) {
      return res.status(400).json({ message: "The last active administrator cannot be deactivated." });
    }
    const user = await User.findByIdAndUpdate(req.params.id, { $set: { isActive } }, { new: true }).select("name email role isActive createdAt");
    res.json({ message: `Account ${isActive ? "activated" : "deactivated"} successfully.`, user });
  } catch (error) { next(error); }
});

router.delete("/users/:id", async (req, res, next) => {
  try {
    if (String(req.params.id) === String(req.user.id)) return res.status(400).json({ message: "You cannot delete your own administrator account." });
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "Account not found." });
    if (user.role === "admin") {
      const adminCount = await User.countDocuments({ role: "admin" });
      if (adminCount <= 1) return res.status(400).json({ message: "The last administrator account cannot be deleted." });
    }
    await user.deleteOne();
    res.json({ message: "Account deleted successfully." });
  } catch (error) { next(error); }
});

export default router;
