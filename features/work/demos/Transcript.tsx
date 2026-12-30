import { useEffect, useState } from "react";

const words =
  "I’d check the query plan first, then measure the impact of the new index.".split(
    " ",
  );
const levels = Array.from({ length: 42 }, (_, i) =>
  Math.round(9 + 68 * Math.abs(Math.sin(i * 0.45) * Math.cos(i * 0.21))),
);

export function Transcript({ seen }: { seen: boolean }) {
  const [count, setCount] = useState(words.length);
  const [playing, setPlaying] = useState(false);
  const ended = count === words.length;
  const label = playing
    ? "Pause transcript"
    : ended
      ? "Replay transcript"
      : "Resume transcript";
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!seen || media.matches) return;
    setCount(0);
    setPlaying(true);
    const stop = () => {
      setPlaying(false);
      setCount(words.length);
    };
    media.addEventListener("change", stop);
    return () => media.removeEventListener("change", stop);
  }, [seen]);
  useEffect(() => {
    if (!playing) return;
    if (ended) {
      setPlaying(false);
      return;
    }
    const timer = setInterval(
      () => setCount((n) => Math.min(words.length, n + 1)),
      265,
    );
    return () => clearInterval(timer);
  }, [playing, ended]);
  return (
    <div className="paper transcript" data-playing={playing}>
      <div className="paper-top">
        <span>Interview transcript</span>
        <button
          aria-label={label}
          title={label}
          data-needs-js
          onClick={() => {
            if (ended) setCount(0);
            setPlaying(!playing);
          }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            {playing ? (
              <path d="M5 3h3v14H5zM12 3h3v14h-3z" fill="currentColor" />
            ) : ended ? (
              <path
                d="M3 4v5h5M3 9a7 7 0 1 1 1 5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path d="M5 3l12 7-12 7z" fill="currentColor" />
            )}
          </svg>
        </button>
      </div>
      <div className="wave" aria-hidden="true">
        {levels.map((h, i) => (
          <i
            key={i}
            data-past={i < (levels.length * count) / words.length}
            style={{ height: h + "%", animationDelay: -i * 0.17 + "s" }}
          />
        ))}
      </div>
      <div className="speech">
        <span className="sr-only">{words.join(" ")}</span>
        <span aria-hidden="true">
          {words.map((word, i) => (
            <span key={i} data-past={i < count}>
              {word}{" "}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
