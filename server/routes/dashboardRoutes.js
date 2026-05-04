const express = require("express");
const Task = require("../models/Task");
const Project = require("../models/Project");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.get("/:projectId", async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.projectId);
    if (!project) return res.status(404).json({ message: "Project not found" });

    const isAdmin = project.admin.equals(req.user._id);
    const isMember = project.members.some((memberId) => memberId.equals(req.user._id));
    if (!isAdmin && !isMember) {
      return res.status(403).json({ message: "Project access required" });
    }

    const baseQuery = isAdmin
      ? { project: project._id }
      : { project: project._id, assignedTo: req.user._id };

    const tasks = await Task.find(baseQuery).populate("assignedTo", "name email");
    const now = new Date();

    const groupedByStatus = {
      todo: 0,
      "in-progress": 0,
      done: 0,
    };
    const tasksPerUser = {};

    tasks.forEach((task) => {
      groupedByStatus[task.status] += 1;
      const userName = task.assignedTo?.name || "Unassigned";
      tasksPerUser[userName] = (tasksPerUser[userName] || 0) + 1;
    });

    res.json({
      totalTasks: tasks.length,
      groupedByStatus,
      tasksPerUser,
      overdueTasks: tasks.filter((task) => task.status !== "done" && task.dueDate < now),
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
