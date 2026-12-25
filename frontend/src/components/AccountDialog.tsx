import { useState } from "react";
import { X } from "lucide-react";
import { updatePassword, updateProfile } from "../services/authService";

export interface User {
  name: string;
  email: string;
}

interface Props {
  user: User | null;
  onClose: () => void;
  onRenamed: (name: string) => void;
}

export default function AccountDialog({ user, onClose, onRenamed }: Props) {
  const [name, setName] = useState(user?.name ?? "");
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  async function saveName() {
    if (!name.trim()) return setMessage({ ok: false, text: "Enter a name." });
    try {
      await updateProfile(name.trim());
      onRenamed(name.trim());
      setMessage({ ok: true, text: "Name saved." });
    } catch {
      setMessage({ ok: false, text: "Your name could not be saved. Try again." });
    }
  }

  async function savePassword() {
    if (!current) return setMessage({ ok: false, text: "Enter your current password." });
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(next)) {
      return setMessage({ ok: false, text: "Use 8+ characters with uppercase, lowercase and a number." });
    }
    try {
      await updatePassword(current, next);
      setCurrent("");
      setNext("");
      setMessage({ ok: true, text: "Password changed." });
    } catch (error: any) {
      setMessage({ ok: false, text: error?.response?.data?.detail || "Password could not be changed." });
    }
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="dialog" role="dialog" aria-modal="true" aria-label="Your account" onClick={(e) => e.stopPropagation()}>
        <header>
          <h2>Your account</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </header>
        <p className="muted">{user?.email}</p>
        <label className="field">Name
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <button className="btn soft" onClick={saveName}>Save name</button>
        <hr />
        <label className="field">Current password
          <input type="password" value={current} onChange={(e) => setCurrent(e.target.value)} />
        </label>
        <label className="field">New password
          <input type="password" value={next} onChange={(e) => setNext(e.target.value)} />
        </label>
        <button className="btn soft" onClick={savePassword}>Change password</button>
        {message && <p className={message.ok ? "note ok" : "note bad"} role="status">{message.text}</p>}
      </div>
    </div>
  );
}
