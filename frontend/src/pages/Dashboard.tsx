import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Lightbulb, Mic, Star, Trophy, TrendingUp } from "lucide-react";
import AppShell from "../components/AppShell";
import Pooja from "../components/Pooja";
import ScoreRing from "../components/ScoreRing";
import { getDashboard } from "../services/dashboardService";
import { getUser } from "../hooks/useAuth";
import type { DashboardStats } from "../types/dashboard";

function tips(average: number, total: number) {
  if (total === 0) return ["Take one interview to set your starting score.", "Try voice mode. Saying answers aloud is closer to the real thing."];
  if (average < 60) return ["Revise core concepts before harder rounds.", "Repeat an Easy interview until your answers feel steady."];
  if (average < 85) return ["Practise by voice and structure each answer: context, action, result.", "Move up one difficulty level."];
  return ["Keep a weekly round going so you stay sharp.", "Rehearse with the job description of the role you want most."];
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [name, setName] = useState("");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    getDashboard().then(setStats).catch(() => setFailed(true));
    getUser().then((u) => setName(String(u.name).split(" ")[0])).catch(() => {});
  }, []);

  const recent = stats?.recent_interviews ?? [];
  const trend = [...recent].reverse().map((item, i) => ({ label: `Round ${i + 1}`, score: item.overall_score }));
  const cards = [
    { label: "Interviews done", value: stats?.total_interviews, icon: Star, color: "marigold" },
    { label: "Average score", value: stats && `${stats.average_score}%`, icon: TrendingUp, color: "mint" },
    { label: "Best score", value: stats && `${stats.best_score}%`, icon: Trophy, color: "coral" },
  ];

  return (
    <AppShell>
      <section className="welcome">
        <div>
          <h1>Hi{name && ` ${name}`}, ready for a round?</h1>
          <p>Pooja has a chair waiting. Ten questions, at your level.</p>
          <Link className="btn big light" to="/interview/setup"><Mic size={20} /> Start interview</Link>
        </div>
        <Pooja />
      </section>

      {failed && <p className="note bad">Your stats could not be loaded. Refresh in a minute if the server was asleep.</p>}

      <div className="stats">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className={`stat ${color}`}>
            <Icon size={28} />
            <b>{value ?? "…"}</b>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <div className="two">
        <section className="panel">
          <h2>Score trend</h2>
          {trend.length < 2 ? (
            <p className="muted">Finish two interviews to see your trend here.</p>
          ) : (
            <ResponsiveContainer width="100%" height={230}>
              <AreaChart data={trend} margin={{ left: -20, right: 8, top: 8 }}>
                <CartesianGrid stroke="#e8e2fb" vertical={false} />
                <XAxis dataKey="label" fontSize={12} stroke="#6f6690" />
                <YAxis domain={[0, 100]} fontSize={12} stroke="#6f6690" />
                <Tooltip />
                <Area type="monotone" dataKey="score" stroke="#6c3bf4" strokeWidth={3} fill="#6c3bf4" fillOpacity={0.15} />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </section>

        <section className="panel sun">
          <h2><Lightbulb size={22} /> Pooja suggests</h2>
          <ul className="tips">
            {tips(stats?.average_score ?? 0, stats?.total_interviews ?? 0).map((tip) => <li key={tip}>{tip}</li>)}
          </ul>
        </section>
      </div>

      <section className="panel">
        <h2>Recent interviews</h2>
        {recent.length === 0 ? (
          <p className="muted">Nothing yet. Your finished rounds will appear here.</p>
        ) : (
          <ul className="list">
            {recent.map((item) => (
              <li key={item.id}>
                <ScoreRing score={item.overall_score} size={56} />
                <div><b>{item.company}</b><span>{item.role}</span></div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </AppShell>
  );
}
