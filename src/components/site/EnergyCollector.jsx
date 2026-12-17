import { useCallback, useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

const TARGET_LAYOUT = [
  { id: "one", kind: "energy", left: "14%", top: "25%", duration: "5.2s", delay: "-1.2s" },
  { id: "two", kind: "energy", left: "38%", top: "19%", duration: "6.1s", delay: "-3s" },
  { id: "three", kind: "energy", left: "72%", top: "27%", duration: "5.7s", delay: "-2s" },
  { id: "four", kind: "energy", left: "85%", top: "62%", duration: "6.4s", delay: "-4s" },
  { id: "five", kind: "energy", left: "58%", top: "77%", duration: "5.5s", delay: "-1.8s" },
  { id: "six", kind: "energy", left: "24%", top: "72%", duration: "6.2s", delay: "-3.6s" },
  { id: "seven", kind: "unstable", left: "49%", top: "48%", duration: "5.8s", delay: "-2.5s" },
  { id: "eight", kind: "unstable", left: "9%", top: "55%", duration: "6.5s", delay: "-4.5s" },
];

function createTargets() {
  return TARGET_LAYOUT.map((target) => ({ ...target, version: 0 }));
}

export default function EnergyCollector({ open, onOpenChange }) {
  const [targets, setTargets] = useState(createTargets);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [playing, setPlaying] = useState(false);
  const [message, setMessage] = useState(
    "Collect blue energy. Avoid unstable particles!"
  );

  const startGame = useCallback(() => {
    setTargets(createTargets());
    setScore(0);
    setCombo(0);
    setTimeLeft(30);
    setMessage("Collect blue energy. Avoid unstable particles!");
    setPlaying(true);
  }, []);

  useEffect(() => {
    if (open) startGame();
  }, [open, startGame]);

  useEffect(() => {
    if (!open || !playing) return undefined;

    const interval = window.setInterval(() => {
      setTimeLeft((current) => Math.max(0, current - 1));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [open, playing]);

  useEffect(() => {
    if (open && playing && timeLeft === 0) {
      setPlaying(false);
      setBestScore((current) => Math.max(current, score));
      setMessage("Time is up! Your energy run is complete.");
    }
  }, [open, playing, timeLeft, score]);

  const collect = (target) => {
    if (!playing || timeLeft === 0) return;

    if (target.kind === "unstable") {
      setScore((current) => Math.max(0, current - 15));
      setCombo(0);
      setMessage("Unstable energy! -15 points. Combo reset.");
    } else {
      const nextCombo = combo + 1;
      const points = 10 + Math.min(nextCombo - 1, 5) * 2;
      setCombo(nextCombo);
      setScore((current) => current + points);
      setMessage(
        `+${points} energy${nextCombo > 1 ? ` • ${nextCombo}× combo` : ""}`
      );
    }

    setTargets((current) =>
      current.map((item) =>
        item.id === target.id
          ? { ...item, version: item.version + 1 }
          : item
      )
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="energy-game-dialog">
        <DialogTitle className="sr-only">Energy Collector</DialogTitle>
        <DialogDescription className="sr-only">
          A thirty-second mini-game. Collect blue energy particles and avoid
          purple unstable particles.
        </DialogDescription>

        <div className="energy-game">
          <div className="energy-game-heading">
            <div>
              <span className="energy-game-eyebrow">A MINI GAME</span>
              <h2>Energy Collector<span>.</span></h2>
              <p>Catch the energy. Keep your combo alive.</p>
            </div>
            <div className="energy-game-timer">
              <span>TIME</span>
              <strong>
                {String(timeLeft).padStart(2, "0")}<small>s</small>
              </strong>
            </div>
          </div>

          <div className="energy-game-progress" aria-hidden="true">
            <span style={{ width: `${(timeLeft / 30) * 100}%` }} />
          </div>

          <div className="energy-game-stats">
            <div className="energy-game-stat">
              <span>SCORE</span>
              <strong>{score}</strong>
            </div>
            <div className="energy-game-stat">
              <span>COMBO</span>
              <strong>{combo > 1 ? `${combo}×` : "—"}</strong>
            </div>
            <div className="energy-game-stat">
              <span>BEST</span>
              <strong>{bestScore}</strong>
            </div>
          </div>

          <div className={`energy-arena${!playing ? " energy-arena--finished" : ""}`}>
            <div className="energy-arena-grid" aria-hidden="true" />
            <div className="energy-arena-glow" aria-hidden="true" />

            {targets.map((target) => (
              <button
                key={`${target.id}-${target.version}`}
                type="button"
                className={`energy-target energy-target--${target.kind}`}
                style={{
                  left: target.left,
                  top: target.top,
                  "--float-duration": target.duration,
                  "--float-delay": target.delay,
                }}
                onClick={() => collect(target)}
                disabled={!playing}
                aria-label={
                  target.kind === "energy"
                    ? "Collect energy particle"
                    : "Unstable particle: avoid"
                }
              >
                <span className="energy-target__core" />
                <span className="energy-target__pulse" />
              </button>
            ))}

            {!playing && timeLeft === 0 && (
              <div className="energy-game-result">
                <span className="energy-game-result-label">RUN COMPLETE</span>
                <strong>{score}<small> pts</small></strong>
                <p>
                  {score >= bestScore && score > 0
                    ? "New personal best!"
                    : "Nice run. Try to beat your score."}
                </p>
                <button
                  type="button"
                  onClick={startGame}
                  className="energy-game-restart"
                >
                  Play again <span aria-hidden="true">↗</span>
                </button>
              </div>
            )}
          </div>

          <div className="energy-game-bottom">
            <p className="energy-game-message" aria-live="polite">{message}</p>
            <div className="energy-game-hint">
              <span><i className="energy-game-dot energy-game-dot--blue" /> Collect</span>
              <span><i className="energy-game-dot energy-game-dot--purple" /> Avoid</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
