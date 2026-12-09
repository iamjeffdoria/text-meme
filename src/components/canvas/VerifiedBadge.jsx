export default function VerifiedBadge({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="#1877f2" />
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="4"
        fill="#1877f2"
        transform="rotate(45 12 12)"
      />
      <path
        d="M7.6 12.4l3 3 5.8-6.2"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}