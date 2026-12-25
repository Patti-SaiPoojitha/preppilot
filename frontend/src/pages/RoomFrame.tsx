import { useEffect, useState, type ReactNode } from "react";
import Brand from "../components/Brand";
import { useInterview } from "../context/InterviewContext";

export default function RoomFrame({ children }: { children: ReactNode }) {
  const { company, role, currentQuestion, totalQuestions } = useInterview();
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const clock = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  return (
    <div className="room">
      <header>
        <Brand />
        <span className="room-title">{company} {role} interview</span>
        <span className="clock">{clock}</span>
      </header>
      <div className="steps" role="progressbar" aria-valuemin={1} aria-valuemax={totalQuestions} aria-valuenow={currentQuestion} aria-label={`Question ${currentQuestion} of ${totalQuestions}`}>
        {Array.from({ length: totalQuestions }, (_, i) => (
          <i key={i} className={i + 1 < currentQuestion ? "done" : i + 1 === currentQuestion ? "now" : ""} />
        ))}
      </div>
      {children}
    </div>
  );
}
