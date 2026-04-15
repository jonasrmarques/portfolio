import React, { useEffect, useState } from "react";
import "./GlitchLoader.css";

const GLITCH_MS = 2600;
const EXIT_MS = 520;

export default function GlitchLoader({ onDone }) {
  const [phase, setPhase] = useState("glitch");

  useEffect(() => {
    const t = setTimeout(() => setPhase("exit"), GLITCH_MS);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (phase !== "exit") return;
    const t = setTimeout(() => onDone(), EXIT_MS);
    return () => clearTimeout(t);
  }, [phase, onDone]);

  return (
    <div
      className={`glitch-loader ${phase === "exit" ? "glitch-loader--exit" : ""}`}
      aria-hidden="true"
    >
      <div className="glitch-loader__noise" />
      <div className="glitch-loader__rgb glitch-loader__rgb--cyan" />
      <div className="glitch-loader__rgb glitch-loader__rgb--magenta" />
      <div className="glitch-loader__scanlines" />
      <div className="glitch-loader__slices" aria-hidden="true">
        <span className="glitch-loader__slice" />
        <span className="glitch-loader__slice" />
        <span className="glitch-loader__slice" />
        <span className="glitch-loader__slice" />
        <span className="glitch-loader__slice" />
      </div>
      <div className="glitch-loader__panel">
        <p className="glitch-loader__text">
          <span className="glitch-loader__text-main">&gt; UPLINK_SYNC</span>
          <span className="glitch-loader__text-shadow glitch-loader__text-shadow--cyan" aria-hidden="true">
            &gt; UPLINK_SYNC
          </span>
          <span className="glitch-loader__text-shadow glitch-loader__text-shadow--magenta" aria-hidden="true">
            &gt; UPLINK_SYNC
          </span>
        </p>
        <p className="glitch-loader__sub">BUFFERING NEURAL_STREAM…</p>
      </div>
      <div className="glitch-loader__vignette" />
    </div>
  );
}
