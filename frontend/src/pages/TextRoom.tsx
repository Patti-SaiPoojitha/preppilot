import { useState } from "react";
import Pooja from "../components/Pooja";
import ScoreRing from "../components/ScoreRing";
import { useInterview } from "../context/InterviewContext";
import RoomFrame from "./RoomFrame";
import useRound from "./useRound";

export default function TextRoom() {
  const { question, answer, setAnswer, evaluation, currentQuestion, totalQuestions } = useInterview();
  const { loading, error, send, end } = useRound();
  const [empty, setEmpty] = useState(false);

  function submit() {
    setEmpty(!answer.trim());
    if (answer.trim()) send(answer);
  }

  return (
    <RoomFrame>
      <main className="text-grid">
        <div>
          <div className="ask">
            <div className="ask-face"><Pooja mood={loading ? "thinking" : "idle"} /></div>
            <section className="question">
              <h2>Question {currentQuestion} of {totalQuestions}</h2>
              <p>{question}</p>
            </section>
          </div>
          <label className="field">Your answer
            <textarea rows={10} value={answer} onChange={(e) => setAnswer(e.target.value)} />
          </label>
          {empty && <p className="note bad">Type an answer before sending.</p>}
          {error && <p className="note bad" role="alert">{error}</p>}
          <div className="row">
            <button className="btn big" onClick={submit} disabled={loading}>{loading ? "Pooja is reading…" : "Send answer"}</button>
            <button className="btn big ghost" onClick={end} disabled={loading}>End interview</button>
          </div>
        </div>

        <aside className="panel">
          <h2>Feedback on your last answer</h2>
          {!evaluation ? (
            <p className="muted">Send your first answer to see scores and notes.</p>
          ) : (
            <>
              <div className="rings">
                {[["Technical", evaluation.technical_score], ["Communication", evaluation.communication_score], ["Confidence", evaluation.confidence_score]].map(([label, score]) => (
                  <figure key={label}>
                    <ScoreRing score={Number(score)} size={72} />
                    <figcaption>{label}</figcaption>
                  </figure>
                ))}
              </div>
              <p>{evaluation.feedback}</p>
              <h3>Did well</h3>
              <ul className="tips">{evaluation.strengths?.map((s: string) => <li key={s}>{s}</li>)}</ul>
              <h3>Improve</h3>
              <ul className="tips">{evaluation.weaknesses?.map((s: string) => <li key={s}>{s}</li>)}</ul>
            </>
          )}
        </aside>
      </main>
    </RoomFrame>
  );
}
