const Project = require("../models/Project");

const loadProject = async (req, res, next) => {
  const projectId = req.params.projectId || req.params.id || req.body.projectId;
  const project = await Project.findById(projectId);

  if (!project) {
    return res.status(404).json({ message: "Project not found" });
  }

  req.project = project;
  next();
};

const requireProjectAdmin = (req, res, next) => {
  if (!req.project.admin.equals(req.user._id)) {
    return res.status(403).json({ message: "Admin access required" });
  }
  next();
};

const requireProjectMember = (req, res, next) => {
  const isAdmin = req.project.admin.equals(req.user._id);
  const isMember = req.project.members.some((memberId) => memberId.equals(req.user._id));

  if (!isAdmin && !isMember) {
    return res.status(403).json({ message: "Project access required" });
  }

  next();
};

module.exports = { loadProject, requireProjectAdmin, requireProjectMember };
