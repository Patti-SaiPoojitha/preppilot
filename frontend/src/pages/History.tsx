import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AppShell from "../components/AppShell";
import Pooja from "../components/Pooja";
import ScoreRing from "../components/ScoreRing";
import { getHistory } from "../services/historyService";
import type { InterviewHistory } from "../types/history";

export default function History() {
  const [items, setItems] = useState<InterviewHistory[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    getHistory().then(setItems).catch(() => setFailed(true));
  }, []);

  return (
    <AppShell>
      <header className="page-head">
        <h1>Your interviews</h1>
        <p className="muted">Every finished round, newest first.</p>
      </header>
      {failed && <p className="note bad">History could not be loaded. Refresh in a minute.</p>}
      {!failed && !items && <p className="muted">Loading…</p>}
      {items?.length === 0 && (
        <div className="empty">
          <Pooja />
          <h2>No interviews yet</h2>
          <Link className="btn big" to="/interview/setup">Start your first</Link>
        </div>
      )}
      <div className="cards">
        {items?.map((item) => (
          <article key={item.id} className="panel">
            <ScoreRing score={item.overall_score} />
            <h2>{item.company}</h2>
            <p>{item.role}</p>
            <p className="muted">
              {item.difficulty}{item.completed_at && `, ${new Date(item.completed_at).toLocaleDateString("en-IN", { dateStyle: "medium" })}`}
            </p>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
