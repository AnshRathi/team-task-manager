const express = require("express");
const Project = require("../models/Project");
const Task = require("../models/Task");
const User = require("../models/User");
const { protect } = require("../middleware/authMiddleware");
const {
  loadProject,
  requireProjectAdmin,
  requireProjectMember,
} = require("../middleware/projectMiddleware");

const router = express.Router();

router.use(protect);

router.get("/", async (req, res, next) => {
  try {
    const projects = await Project.find({
      $or: [{ admin: req.user._id }, { members: req.user._id }],
    })
      .populate("admin", "name email")
      .populate("members", "name email")
      .sort({ createdAt: -1 });

    res.json(projects);
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Project name is required" });
    }

    const project = await Project.create({
      name,
      description,
      admin: req.user._id,
      members: [req.user._id],
    });

    res.status(201).json(await project.populate("admin members", "name email"));
  } catch (error) {
    next(error);
  }
});

router.get("/:id", loadProject, requireProjectMember, async (req, res, next) => {
  try {
    await req.project.populate("admin members", "name email");
    const query = req.project.admin.equals(req.user._id)
      ? { project: req.project._id }
      : { project: req.project._id, assignedTo: req.user._id };

    const tasks = await Task.find(query)
      .populate("assignedTo createdBy", "name email")
      .sort({ createdAt: -1 });

    res.json({ project: req.project, tasks });
  } catch (error) {
    next(error);
  }
});

router.post("/:id/members", loadProject, requireProjectAdmin, async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Member email is required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    if (!req.project.members.some((memberId) => memberId.equals(user._id))) {
      req.project.members.push(user._id);
      await req.project.save();
    }

    res.json(await req.project.populate("admin members", "name email"));
  } catch (error) {
    next(error);
  }
});

router.delete("/:id/members/:userId", loadProject, requireProjectAdmin, async (req, res, next) => {
  try {
    if (req.project.admin.equals(req.params.userId)) {
      return res.status(400).json({ message: "Cannot remove the project admin" });
    }

    req.project.members = req.project.members.filter(
      (memberId) => !memberId.equals(req.params.userId)
    );
    await req.project.save();

    await Task.updateMany(
      { project: req.project._id, assignedTo: req.params.userId },
      { assignedTo: req.project.admin }
    );

    res.json(await req.project.populate("admin members", "name email"));
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", loadProject, requireProjectAdmin, async (req, res, next) => {
  try {
    await Task.deleteMany({ project: req.project._id });
    await req.project.deleteOne();
    res.json({ message: "Project deleted" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
