"use client";

import { useRef, useState } from "react";
import styles from "./AudioSample.module.css";

export type AudioSampleData = {
  src: string;
  length: number;
  peaks: readonly number[];
  title: string;
  meta: string;
  play: string;
  pause: string;
  seek: string;
};

function clock(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function AudioSample({ src, length, peaks, title, meta, play, pause, seek }: AudioSampleData) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(length);
  const progress = duration ? time / duration : 0;

  const toggle = () => {
    const el = audio.current;
    if (!el) return;
    if (el.paused) void el.play();
    else el.pause();
  };

  return (
    <div className={styles.player} data-playing={playing || undefined}>
      <audio
        ref={audio}
        src={src}
        preload="metadata"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || length)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      <button
        type="button"
        className={styles.toggle}
        data-cursor="play"
        onClick={toggle}
        aria-label={playing ? pause : play}
      >
        {playing ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
          </svg>
        )}
      </button>
      <div className={styles.body}>
        <div className={styles.head}>
          <span className={styles.title}>{title}</span>
          <span className={styles.meta}>{meta}</span>
          <span className={styles.time}>
            {clock(time)} / {clock(duration)}
          </span>
        </div>
        <div className={styles.wave}>
          {peaks.map((peak, i) => (
            <span
              key={i}
              className={i / peaks.length < progress ? `${styles.bar} ${styles.played}` : styles.bar}
              style={{ height: `${Math.round(peak * 100)}%` }}
            />
          ))}
          <input
            type="range"
            className={styles.seek}
            min={0}
            max={duration}
            step={0.1}
            value={time}
            aria-label={seek}
            aria-valuetext={`${clock(time)} / ${clock(duration)}`}
            onChange={(e) => {
              const el = audio.current;
              if (!el) return;
              el.currentTime = Number(e.target.value);
              setTime(el.currentTime);
            }}
          />
        </div>
      </div>
    </div>
  );
}
