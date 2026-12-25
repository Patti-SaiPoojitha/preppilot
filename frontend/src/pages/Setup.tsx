import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Briefcase, Code2, FileText, Keyboard, Mic, Network, Puzzle, Upload, Users, UserRound } from "lucide-react";
import AppShell from "../components/AppShell";
import Pooja from "../components/Pooja";
import { useInterview } from "../context/InterviewContext";
import { startInterview } from "../services/interviewService";
import { analyzeResume } from "../services/resumeService";

const TYPES = [
  { value: "Technical", icon: Code2 },
  { value: "HR", icon: Users },
  { value: "Behavioral", icon: UserRound },
  { value: "System Design", icon: Network },
  { value: "DSA", icon: Puzzle },
  { value: "Resume", icon: FileText },
];
const list = (text: string) => text.split(",").map((s) => s.trim()).filter(Boolean);

export default function Setup() {
  const navigate = useNavigate();
  const { interviewMode, setInterviewMode, beginInterview } = useInterview();
  const [busy, setBusy] = useState(false);
  const [reading, setReading] = useState(false);
  const [resumeNote, setResumeNote] = useState<{ ok: boolean; text: string } | null>(null);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "", current_company: "", company: "", role: "", experience: 1,
    difficulty: "Easy", interview_type: "Technical", skills: "", projects: "", job_description: "",
  });
  const set = (key: keyof typeof form, value: string | number) => setForm((f) => ({ ...f, [key]: value }));
  const speechSupported = "SpeechRecognition" in window || "webkitSpeechRecognition" in window;

  async function readResume(file?: File) {
    if (!file) return;
    setReading(true);
    setResumeNote(null);
    try {
      const r = await analyzeResume(file);
      setForm((f) => ({
        ...f,
        name: r.name || f.name,
        current_company: r.current_company || "",
        role: r.suggested_role || f.role,
        experience: r.experience ?? f.experience,
        skills: (r.skills ?? []).join(", "),
        projects: (r.projects ?? []).join(", "),
        interview_type: "Resume",
      }));
      setResumeNote({ ok: true, text: `${file.name} read. Check the details below.` });
    } catch {
      setResumeNote({ ok: false, text: "That resume could not be read. Upload a PDF under 10 MB, or fill in the form yourself." });
    } finally {
      setReading(false);
    }
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.company.trim() || !form.role.trim() || !form.skills.trim()) {
      return setError("Add your name, target company, target role and at least one skill.");
    }
    setError("");
    setBusy(true);
    try {
      const response = await startInterview({ ...form, skills: list(form.skills), projects: list(form.projects) });
      beginInterview(response.session_id, response.question, form.company, form.role);
      navigate("/interview");
    } catch {
      setError("The interview could not start. The server may be waking up, so wait a minute and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AppShell>
      <header className="page-head">
        <h1>Set up your interview</h1>
        <p className="muted">Start with a resume, or type the details.</p>
      </header>

      <form className="setup" onSubmit={submit} noValidate>
        <div className="setup-main">
          <label className="drop">
            <Upload size={30} />
            <b>{reading ? "Reading your resume…" : "Upload your resume (PDF)"}</b>
            <span>It fills in the form for you</span>
            <input type="file" accept=".pdf" disabled={reading} onChange={(e) => readResume(e.target.files?.[0])} />
          </label>
          {resumeNote && <p className={resumeNote.ok ? "note ok" : "note bad"}>{resumeNote.text}</p>}

          <section className="panel">
            <h2><Briefcase size={22} /> The job</h2>
            <div className="grid2">
              <label className="field">Your name<input value={form.name} onChange={(e) => set("name", e.target.value)} /></label>
              <label className="field">Current company (optional)<input value={form.current_company} onChange={(e) => set("current_company", e.target.value)} /></label>
              <label className="field">Target company<input placeholder="Microsoft" value={form.company} onChange={(e) => set("company", e.target.value)} /></label>
              <label className="field">Target role<input placeholder="Software Engineer" value={form.role} onChange={(e) => set("role", e.target.value)} /></label>
              <label className="field">Years of experience<input type="number" min={0} value={form.experience} onChange={(e) => set("experience", Math.max(0, Number(e.target.value)))} /></label>
            </div>
            <label className="field">Skills, separated by commas<textarea rows={2} placeholder="Python, FastAPI, AWS" value={form.skills} onChange={(e) => set("skills", e.target.value)} /></label>
            <label className="field">Projects, separated by commas<textarea rows={2} value={form.projects} onChange={(e) => set("projects", e.target.value)} /></label>
            <label className="field">Job description (optional)<textarea rows={6} placeholder="Paste it here and questions will follow it" value={form.job_description} onChange={(e) => set("job_description", e.target.value)} /></label>
          </section>

          <section className="panel">
            <h2>Interview type</h2>
            <div className="choices">
              {TYPES.map(({ value, icon: Icon }) => (
                <button type="button" key={value} aria-pressed={form.interview_type === value} onClick={() => set("interview_type", value)}>
                  <Icon size={26} /> {value}
                </button>
              ))}
            </div>
            <h2>Difficulty</h2>
            <div className="segment">
              {["Easy", "Medium", "Hard"].map((level) => (
                <button type="button" key={level} aria-pressed={form.difficulty === level} onClick={() => set("difficulty", level)}>{level}</button>
              ))}
            </div>
          </section>
        </div>

        <aside className="setup-side">
          <Pooja />
          <h2>Pooja AI</h2>
          <div className="segment">
            <button type="button" aria-pressed={interviewMode === "voice"} onClick={() => setInterviewMode("voice")}><Mic size={16} /> Voice</button>
            <button type="button" aria-pressed={interviewMode === "text"} onClick={() => setInterviewMode("text")}><Keyboard size={16} /> Text</button>
          </div>
          {interviewMode === "voice" && !speechSupported && (
            <p className="note bad">This browser cannot hear you. Use Chrome or Edge, or choose Text.</p>
          )}
          <p className="summary">{form.difficulty} {form.interview_type} round{form.company && ` for ${form.company}`}</p>
          {error && <p className="note bad" role="alert">{error}</p>}
          <button className="btn big" disabled={busy}>{busy ? "Pooja is preparing…" : "Start interview"}</button>
        </aside>
      </form>
    </AppShell>
  );
}
