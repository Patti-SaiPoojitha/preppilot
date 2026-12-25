export const APP_NAME = "PrepPilot";
export const APP_FULL_NAME = "Poojitha's AI Interview Pilot";

export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#6c3bf4" />
      <path d="M10 23 39 11 30 37l-7-9z" fill="#fff" />
      <path d="m23 28 16-17-19 14z" fill="#ffc857" />
      <path d="m23 28-1 8 5-4z" fill="#ff5d8f" />
    </svg>
  );
}

export default function Brand() {
  return (
    <span className="brand">
      <LogoMark />
      <span>
        <b>{APP_NAME}</b>
        <small>{APP_FULL_NAME}</small>
      </span>
    </span>
  );
}
