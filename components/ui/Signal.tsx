// Nested contours around a twisted closed curve. Render once at build time.
export function Signal() {
  return (
    <svg aria-hidden="true" className="signal" viewBox="-300 -300 600 600">
      <defs>
        <linearGradient id="spectrum" x1="0%" y1="20%" x2="92%" y2="83%">
          <stop stopColor="#6ebfff" />
          <stop offset=".34" stopColor="#9280ff" />
          <stop offset=".63" stopColor="#d9bbff" />
          <stop offset="1" stopColor="#6550fc" />
        </linearGradient>
      </defs>
      <g stroke="url(#spectrum)" fill="none" strokeWidth="1.35">
        {Array.from({ length: 80 }, (_, i) => {
          const u = i / 79;
          // A family of offset ellipses, twisting across a diagonal axis.
          const angle = -74 + u * 128;
          const radius = 92 + 55 * Math.cos(2 * Math.PI * u);
          return (
            <ellipse
              key={i}
              rx={radius.toFixed(2)}
              ry="191"
              transform={`translate(${(u - 0.5) * 210} ${Math.round(38 * Math.sin(2 * Math.PI * u))}) rotate(${angle.toFixed(2)})`}
            />
          );
        })}
      </g>
    </svg>
  );
}
