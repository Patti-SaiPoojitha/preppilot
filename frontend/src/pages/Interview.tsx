import { Navigate } from "react-router-dom";
import { useInterview } from "../context/InterviewContext";
import TextRoom from "./TextRoom";
import VoiceRoom from "./VoiceRoom";

export default function Interview() {
  const { sessionId, interviewMode } = useInterview();
  if (!sessionId) return <Navigate to="/interview/setup" replace />;
  return interviewMode === "voice" ? <VoiceRoom /> : <TextRoom />;
}
