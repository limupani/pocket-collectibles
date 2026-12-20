// Heavy six-armed asterisk, drawn as SVG so it looks the same in every font.
export default function Asterisk({ size = 48, color = 'var(--accent-strong)', className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      {[0, 60, 120].map((angle) => (
        <rect
          key={angle}
          x="40"
          y="2"
          width="20"
          height="96"
          rx="4"
          fill={color}
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
    </svg>
  )
}
