export const tone = (score: number) => (score >= 80 ? "high" : score >= 50 ? "mid" : "low");

export default function ScoreRing({ score, size = 96 }: { score: number; size?: number }) {
  const value = Math.max(0, Math.min(100, score || 0));
  return (
    <span className={`ring ${tone(value)}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="42" />
        <circle className="fill" cx="50" cy="50" r="42" pathLength="100" strokeDasharray={`${value} 100`} />
      </svg>
      <b style={{ fontSize: size * 0.26 }}>{value}%</b>
    </span>
  );
}
