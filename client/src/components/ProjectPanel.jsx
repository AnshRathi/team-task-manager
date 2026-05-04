import { useState } from "react";

export default function ProjectPanel({
  projects,
  activeProjectId,
  activeProject,
  isAdmin,
  onSelectProject,
  onCreateProject,
  onAddMember,
  onRemoveMember,
}) {
  const [projectForm, setProjectForm] = useState({ name: "", description: "" });
  const [memberEmail, setMemberEmail] = useState("");

  const submitProject = async (event) => {
    event.preventDefault();
    await onCreateProject(projectForm);
    setProjectForm({ name: "", description: "" });
  };

  const submitMember = async (event) => {
    event.preventDefault();
    await onAddMember(memberEmail);
    setMemberEmail("");
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Projects</h2>
        <select value={activeProjectId} onChange={(event) => onSelectProject(event.target.value)}>
          <option value="">Select project</option>
          {projects.map((project) => (
            <option key={project._id} value={project._id}>
              {project.name}
            </option>
          ))}
        </select>
      </div>

      <form className="grid-form" onSubmit={submitProject}>
        <input
          placeholder="Project name"
          value={projectForm.name}
          onChange={(event) => setProjectForm({ ...projectForm, name: event.target.value })}
          required
        />
        <input
          placeholder="Description"
          value={projectForm.description}
          onChange={(event) => setProjectForm({ ...projectForm, description: event.target.value })}
        />
        <button type="submit">Create Project</button>
      </form>

      {activeProject && (
        <div className="members">
          <h3>Members</h3>
          <div className="member-list">
            {activeProject.members?.map((member) => (
              <span key={member._id} className="pill">
                {member.name}
                {isAdmin && activeProject.admin?._id !== member._id && (
                  <button onClick={() => onRemoveMember(member._id)} type="button">x</button>
                )}
              </span>
            ))}
          </div>
          {isAdmin && (
            <form className="inline-form" onSubmit={submitMember}>
              <input
                type="email"
                placeholder="Member email"
                value={memberEmail}
                onChange={(event) => setMemberEmail(event.target.value)}
                required
              />
              <button type="submit">Add Member</button>
            </form>
          )}
        </div>
      )}
    </section>
  );
}
