import { Link } from "react-router-dom";
import { BarChart3, FileText, Map, Mic } from "lucide-react";
import Brand, { APP_FULL_NAME, APP_NAME } from "../components/Brand";
import Pooja, { Wave } from "../components/Pooja";
import ScoreRing from "../components/ScoreRing";
import { isAuthenticated } from "../hooks/useAuth";

const STEPS = [
  { title: "Tell Pooja the job", text: "Add your resume, target company, role and the job description." },
  { title: "Talk it through", text: "Answer 10 questions by voice or typing. Follow-ups build on what you said." },
  { title: "Read your report", text: "See scores, strengths, gaps and what to study next." },
];

export default function Landing() {
  const loggedIn = isAuthenticated();
  const start = loggedIn ? "/interview/setup" : "/register";

  return (
    <div className="landing">
      <header className="top">
        <Brand />
        <nav>
          <a href="#how">How it works</a>
          <a href="#features">What you get</a>
          {loggedIn ? (
            <Link className="btn" to="/dashboard">Open dashboard</Link>
          ) : (
            <>
              <Link to="/login">Log in</Link>
              <Link className="btn" to="/register">Create account</Link>
            </>
          )}
        </nav>
      </header>

      <section className="hero">
        <div>
          <h1>Rehearse the interview before it counts.</h1>
          <p>
            Pooja AI asks real follow-up questions, listens to your answers and tells you
            exactly what to work on.
          </p>
          <div className="row">
            <Link className="btn big" to={start}><Mic size={20} /> Start a practice interview</Link>
            {!loggedIn && <Link className="btn big ghost" to="/login">I have an account</Link>}
          </div>
        </div>
        <div className="stage">
          <div className="call">
            <Pooja mood="speaking" />
            <footer><b>Pooja AI</b> <Wave active /></footer>
          </div>
          <p className="bubble">"Walk me through a bug that took you more than a day."</p>
          <div className="sticker">
            <ScoreRing score={82} size={76} />
            <span>Sample score<br />Communication</span>
          </div>
        </div>
      </section>

      <section id="how" className="band">
        <h2>One practice round, three moves</h2>
        <ol className="path">
          {STEPS.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="features" className="bento">
        <article className="tile grape wide">
          <Mic size={32} />
          <h3>A spoken conversation</h3>
          <p>Pooja reads each question aloud and writes down your answer as you speak.</p>
        </article>
        <article className="tile marigold">
          <FileText size={32} />
          <h3>Built from your resume</h3>
          <p>Upload a PDF and the setup form fills itself in.</p>
        </article>
        <article className="tile mint">
          <BarChart3 size={32} />
          <h3>Three scores</h3>
          <p>Technical, communication and confidence.</p>
        </article>
        <article className="tile coral wide">
          <Map size={32} />
          <h3>A study roadmap</h3>
          <p>Your weak spots become a list of what to practise before the real day.</p>
        </article>
      </section>

      <section className="cta">
        <h2>Your next interview can feel like your second.</h2>
        <Link className="btn big light" to={start}>Practise with Pooja</Link>
      </section>

      <footer className="foot">© 2026 Poojitha. {APP_NAME}: {APP_FULL_NAME}.</footer>
    </div>
  );
}
