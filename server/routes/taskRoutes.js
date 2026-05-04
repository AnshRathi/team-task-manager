const express = require("express");
const Task = require("../models/Task");
const { protect } = require("../middleware/authMiddleware");
const { loadProject, requireProjectAdmin } = require("../middleware/projectMiddleware");

const router = express.Router();

router.use(protect);

router.post("/", loadProject, requireProjectAdmin, async (req, res, next) => {
  try {
    const { title, description, dueDate, priority, assignedTo } = req.body;

    if (!title || !dueDate || !assignedTo) {
      return res.status(400).json({ message: "Title, due date, and assignee are required" });
    }

    const isProjectMember = req.project.members.some((memberId) => memberId.equals(assignedTo));
    if (!isProjectMember) {
      return res.status(400).json({ message: "Assignee must be a project member" });
    }

    const task = await Task.create({
      title,
      description,
      dueDate,
      priority,
      assignedTo,
      project: req.project._id,
      createdBy: req.user._id,
    });

    res.status(201).json(await task.populate("assignedTo createdBy", "name email"));
  } catch (error) {
    next(error);
  }
});

router.patch("/:id/status", async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!["todo", "in-progress", "done"].includes(status)) {
      return res.status(400).json({ message: "Invalid task status" });
    }

    const task = await Task.findById(req.params.id).populate("project");
    if (!task) return res.status(404).json({ message: "Task not found" });

    const isAdmin = task.project.admin.equals(req.user._id);
    const isAssignedUser = task.assignedTo.equals(req.user._id);

    if (!isAdmin && !isAssignedUser) {
      return res.status(403).json({ message: "You can update assigned tasks only" });
    }

    task.status = status;
    await task.save();
    res.json(await task.populate("assignedTo createdBy", "name email"));
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id).populate("project");
    if (!task) return res.status(404).json({ message: "Task not found" });

    if (!task.project.admin.equals(req.user._id)) {
      return res.status(403).json({ message: "Admin access required" });
    }

    await task.deleteOne();
    res.json({ message: "Task deleted" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
