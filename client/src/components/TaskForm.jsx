import { useState } from "react";

export default function TaskForm({ members, onCreateTask }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "medium",
    assignedTo: "",
  });

  const updateField = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onCreateTask(form);
    setForm({ title: "", description: "", dueDate: "", priority: "medium", assignedTo: "" });
  };

  return (
    <section className="panel">
      <h2>Create Task</h2>
      <form className="task-form" onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" value={form.title} onChange={updateField} required />
        <input
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={updateField}
        />
        <input name="dueDate" type="date" value={form.dueDate} onChange={updateField} required />
        <select name="priority" value={form.priority} onChange={updateField}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <select name="assignedTo" value={form.assignedTo} onChange={updateField} required>
          <option value="">Assign to</option>
          {members.map((member) => (
            <option key={member._id} value={member._id}>
              {member.name}
            </option>
          ))}
        </select>
        <button type="submit">Create Task</button>
      </form>
    </section>
  );
}
