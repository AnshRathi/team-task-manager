export default function Dashboard({ dashboard }) {
  if (!dashboard) return null;

  return (
    <section className="dashboard-grid">
      <div className="metric">
        <span>Total Tasks</span>
        <strong>{dashboard.totalTasks}</strong>
      </div>
      <div className="metric">
        <span>Todo</span>
        <strong>{dashboard.groupedByStatus.todo}</strong>
      </div>
      <div className="metric">
        <span>In Progress</span>
        <strong>{dashboard.groupedByStatus["in-progress"]}</strong>
      </div>
      <div className="metric">
        <span>Done</span>
        <strong>{dashboard.groupedByStatus.done}</strong>
      </div>
      <div className="metric wide">
        <span>Tasks Per User</span>
        <div className="mini-list">
          {Object.entries(dashboard.tasksPerUser).map(([name, count]) => (
            <p key={name}>{name}: {count}</p>
          ))}
          {Object.keys(dashboard.tasksPerUser).length === 0 && <p>None</p>}
        </div>
      </div>
      <div className="metric wide">
        <span>Overdue Tasks</span>
        <strong>{dashboard.overdueTasks.length}</strong>
      </div>
    </section>
  );
}
