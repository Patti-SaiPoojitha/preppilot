import { Keyboard, Mic, MicOff, PhoneOff, Send } from "lucide-react";
import Pooja, { Wave } from "../components/Pooja";
import { useInterview } from "../context/InterviewContext";
import useInterviewStage from "../hooks/useInterviewStage";
import useVoiceInterview from "../hooks/useVoiceInterview";
import RoomFrame from "./RoomFrame";
import useRound from "./useRound";

const STATUS = { idle: "Waiting", speaking: "Pooja is speaking", listening: "Listening to you", thinking: "Pooja is thinking" };

export default function VoiceRoom() {
  const { question, answer, recruiterState, stage, currentQuestion, totalQuestions, setInterviewMode } = useInterview();
  const { loading, error, send, end } = useRound();
  useInterviewStage();
  const { muted, toggleMute, finishAnswer } = useVoiceInterview(send);
  const supported = "SpeechRecognition" in window || "webkitSpeechRecognition" in window;

  if (stage === "connecting") {
    return (
      <div className="connecting">
        <Pooja />
        <h1>Connecting you to Pooja…</h1>
        <p className="muted">Allow the microphone when your browser asks.</p>
      </div>
    );
  }

  return (
    <RoomFrame>
      <main className="call-grid">
        <section className={`speaker ${recruiterState}`}>
          <Pooja mood={recruiterState} />
          <footer>
            <b>Pooja AI</b>
            <span role="status">{STATUS[recruiterState]}</span>
            <Wave active={recruiterState === "speaking"} />
          </footer>
        </section>

        <div className="side">
          <section className="question">
            <h2>Question {currentQuestion} of {totalQuestions}</h2>
            <p>{question}</p>
          </section>
          <section className="transcript">
            <header><b>Your answer</b> <Wave active={recruiterState === "listening" && !muted} /></header>
            <p className={answer ? "" : "muted"}>{answer || "Your words appear here as you speak. Pause for 5 seconds to send."}</p>
          </section>
          {!supported && <p className="note bad">This browser cannot hear you. Switch to typing below.</p>}
          {error && <p className="note bad" role="alert">{error}</p>}
        </div>
      </main>

      <nav className="dock">
        <button onClick={toggleMute} aria-pressed={muted}>{muted ? <MicOff /> : <Mic />} {muted ? "Unmute" : "Mute"}</button>
        <button className="primary" onClick={finishAnswer} disabled={loading || recruiterState === "speaking"}><Send /> Send answer</button>
        <button onClick={() => { window.speechSynthesis.cancel(); setInterviewMode("text"); }}><Keyboard /> Type instead</button>
        <button className="danger" onClick={end} disabled={loading}><PhoneOff /> End</button>
      </nav>
    </RoomFrame>
  );
}
