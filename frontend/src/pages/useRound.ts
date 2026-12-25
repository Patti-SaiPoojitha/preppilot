import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useInterview } from "../context/InterviewContext";
import { submitAnswer } from "../services/interviewService";
import { endInterview } from "../services/reportService";

/** Shared submit / finish actions for the voice and text rooms. */
export default function useRound() {
  const ctx = useInterview();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function finish() {
    const report = await endInterview(ctx.sessionId);
    ctx.setReport(report);
    navigate("/report");
  }

  async function send(answer: string) {
    if (loading) return;
    setLoading(true);
    setError("");
    ctx.setRecruiterState("thinking");
    try {
      const response = await submitAnswer({ session_id: ctx.sessionId, answer });
      ctx.setEvaluation(response.evaluation);
      if (response.interview_completed) return await finish();
      ctx.setQuestion(response.question);
      ctx.setCurrentQuestion(response.question_number);
      ctx.setAnswer("");
      ctx.setRecruiterState("speaking");
    } catch {
      setError("Your answer did not reach Pooja. Send it again.");
      ctx.setRecruiterState("idle");
    } finally {
      setLoading(false);
    }
  }

  async function end() {
    if (loading) return;
    if (!window.confirm("End the interview now and get your report?")) return;
    setLoading(true);
    try {
      await finish();
    } catch {
      setError("The report could not be created. Try ending again.");
    } finally {
      setLoading(false);
    }
  }

  return { loading, error, send, end };
}
