import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function AuthForm() {
  const { login, signup } = useAuth();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const updateField = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      if (mode === "signup") await signup(form);
      else await login({ email: form.email, password: form.password });
    } catch (error) {
      setError(error.response?.data?.message || "Authentication failed");
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="eyebrow">Team Task Manager</p>
        <h1>{mode === "signup" ? "Create account" : "Login"}</h1>
        <form onSubmit={handleSubmit}>
          {mode === "signup" && (
            <label>
              Name
              <input name="name" value={form.name} onChange={updateField} required />
            </label>
          )}
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={updateField} required />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              value={form.password}
              minLength="6"
              onChange={updateField}
              required
            />
          </label>
          {error && <p className="error">{error}</p>}
          <button type="submit">{mode === "signup" ? "Signup" : "Login"}</button>
        </form>
        <button
          className="link-button"
          onClick={() => setMode(mode === "signup" ? "login" : "signup")}
        >
          {mode === "signup" ? "Already have an account? Login" : "Need an account? Signup"}
        </button>
      </section>
    </main>
  );
}
