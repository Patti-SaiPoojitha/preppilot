import { useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import Brand from "../components/Brand";
import Pooja from "../components/Pooja";
import { login } from "../hooks/useAuth";
import { registerUser } from "../services/authService";

function Split({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <div className="auth">
      <aside>
        <Link to="/"><Brand /></Link>
        <Pooja />
        <p>"Take a breath. We will practise until this feels easy."</p>
      </aside>
      <main>
        <h1>{title}</h1>
        <p className="muted">{lead}</p>
        {children}
      </main>
    </div>
  );
}

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!email || !password) return setError("Enter your email and password.");
    setBusy(true);
    setError("");
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err?.response?.status === 401
        ? "That email and password do not match."
        : "The server is not responding. It may be waking up, so try again in a minute.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Split title="Welcome back" lead="Log in to continue practising.">
      <form onSubmit={submit}>
        <label className="field">Email
          <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="field">Password
          <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {error && <p className="note bad" role="alert">{error}</p>}
        <button className="btn big" disabled={busy}>{busy ? "Logging in…" : "Log in"}</button>
      </form>
      <p>New here? <Link to="/register">Create an account</Link></p>
    </Split>
  );
}

export function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm({ ...form, [key]: e.target.value });

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return setError("Fill in every field.");
    if (form.password.length < 8) return setError("Use at least 8 characters for your password.");
    if (form.password !== form.confirm) return setError("The two passwords do not match.");
    setBusy(true);
    setError("");
    try {
      await registerUser({ name: form.name, email: form.email, password: form.password });
      navigate("/login");
    } catch (err: any) {
      const detail = err?.response?.data?.detail;
      setError(typeof detail === "string" ? detail : "Your account could not be created. Check your email address and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Split title="Create your account" lead="It takes under a minute.">
      <form onSubmit={submit}>
        <label className="field">Full name<input autoComplete="name" value={form.name} onChange={set("name")} /></label>
        <label className="field">Email<input type="email" autoComplete="email" value={form.email} onChange={set("email")} /></label>
        <label className="field">Password<input type="password" autoComplete="new-password" value={form.password} onChange={set("password")} /></label>
        <label className="field">Confirm password<input type="password" autoComplete="new-password" value={form.confirm} onChange={set("confirm")} /></label>
        {error && <p className="note bad" role="alert">{error}</p>}
        <button className="btn big" disabled={busy}>{busy ? "Creating…" : "Create account"}</button>
      </form>
      <p>Already registered? <Link to="/login">Log in</Link></p>
    </Split>
  );
}
