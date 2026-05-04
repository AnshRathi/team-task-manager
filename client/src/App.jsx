import { useEffect, useMemo, useState } from "react";
import api from "./api/axios";
import { useAuth } from "./context/AuthContext";
import AuthForm from "./components/AuthForm";
import Dashboard from "./components/Dashboard";
import ProjectPanel from "./components/ProjectPanel";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

export default function App() {
  const { user, logout } = useAuth();
  const [projects, setProjects] = useState([]);
  const [activeProjectId, setActiveProjectId] = useState("");
  const [activeProject, setActiveProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [dashboard, setDashboard] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const isAdmin = useMemo(() => {
    return activeProject?.admin?._id === user?.id || activeProject?.admin?.id === user?.id;
  }, [activeProject, user]);

  const showMessage = (text) => {
    setMessage(text);
    window.setTimeout(() => setMessage(""), 3000);
  };

  const loadProjects = async () => {
    const { data } = await api.get("/projects");
    setProjects(data);
    if (!activeProjectId && data[0]) setActiveProjectId(data[0]._id);
  };

  const loadProjectDetails = async (projectId) => {
    if (!projectId) return;
    const [{ data: projectData }, { data: dashboardData }] = await Promise.all([
      api.get(`/projects/${projectId}`),
      api.get(`/dashboard/${projectId}`),
    ]);
    setActiveProject(projectData.project);
    setTasks(projectData.tasks);
    setDashboard(dashboardData);
  };

  useEffect(() => {
    if (user) {
      loadProjects().catch((error) => showMessage(error.response?.data?.message || "Load failed"));
    }
  }, [user]);

  useEffect(() => {
    if (activeProjectId) {
      setLoading(true);
      loadProjectDetails(activeProjectId)
        .catch((error) => showMessage(error.response?.data?.message || "Project load failed"))
        .finally(() => setLoading(false));
    }
  }, [activeProjectId]);

  const refreshAll = async () => {
    await loadProjects();
    await loadProjectDetails(activeProjectId);
  };

  const handleCreateProject = async (form) => {
    const { data } = await api.post("/projects", form);
    setProjects((current) => [data, ...current]);
    setActiveProjectId(data._id);
    showMessage("Project created");
  };

  const handleAddMember = async (email) => {
    const { data } = await api.post(`/projects/${activeProjectId}/members`, { email });
    setActiveProject(data);
    showMessage("Member added");
  };

  const handleRemoveMember = async (memberId) => {
    const { data } = await api.delete(`/projects/${activeProjectId}/members/${memberId}`);
    setActiveProject(data);
    await loadProjectDetails(activeProjectId);
    showMessage("Member removed");
  };

  const handleCreateTask = async (form) => {
    await api.post("/tasks", { ...form, projectId: activeProjectId });
    await loadProjectDetails(activeProjectId);
    showMessage("Task created");
  };

  const handleStatusChange = async (taskId, status) => {
    await api.patch(`/tasks/${taskId}/status`, { status });
    await loadProjectDetails(activeProjectId);
  };

  if (!user) return <AuthForm />;

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Team Task Manager</p>
          <h1>Welcome, {user.name}</h1>
        </div>
        <button className="secondary" onClick={logout}>Logout</button>
      </header>

      {message && <div className="notice">{message}</div>}

      <ProjectPanel
        projects={projects}
        activeProjectId={activeProjectId}
        activeProject={activeProject}
        isAdmin={isAdmin}
        onSelectProject={setActiveProjectId}
        onCreateProject={handleCreateProject}
        onAddMember={handleAddMember}
        onRemoveMember={handleRemoveMember}
      />

      {loading && <p className="muted">Loading project...</p>}

      {activeProject && (
        <>
          <Dashboard dashboard={dashboard} />
          {isAdmin && (
            <TaskForm members={activeProject.members || []} onCreateTask={handleCreateTask} />
          )}
          <TaskList tasks={tasks} onStatusChange={handleStatusChange} />
        </>
      )}
    </main>
  );
}
