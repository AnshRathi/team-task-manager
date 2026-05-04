const statuses = ["todo", "in-progress", "done"];

export default function TaskList({ tasks, onStatusChange }) {
  return (
    <section className="panel">
      <h2>Tasks</h2>
      <div className="task-list">
        {tasks.length === 0 && <p className="muted">No tasks yet.</p>}
        {tasks.map((task) => (
          <article key={task._id} className="task-card">
            <div>
              <div className="task-title-row">
                <h3>{task.title}</h3>
                <span className={`priority ${task.priority}`}>{task.priority}</span>
              </div>
              <p>{task.description || "No description"}</p>
              <p className="muted">
                Assigned to {task.assignedTo?.name} · Due {new Date(task.dueDate).toLocaleDateString()}
              </p>
            </div>
            <select value={task.status} onChange={(event) => onStatusChange(task._id, event.target.value)}>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </article>
        ))}
      </div>
    </section>
  );
}
