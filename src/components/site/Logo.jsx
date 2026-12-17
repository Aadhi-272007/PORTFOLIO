import { useState } from "react";
import { Link } from "@tanstack/react-router";
import EnergyCollector from "./EnergyCollector";

export default function Logo({ compact = false }) {
  const [gameOpen, setGameOpen] = useState(false);

  return (
    <>
      <div className="inline-flex items-center gap-3">
        <button
          type="button"
          className="energy-orb-button group"
          aria-label="Play Energy Collector mini-game"
          title="Play Energy Collector"
          onClick={() => setGameOpen(true)}
        >
          <span className="energy-orb" aria-hidden="true">
            <span className="energy-orb__aura" />
            <span className="energy-orb__ring energy-orb__ring--one" />
            <span className="energy-orb__ring energy-orb__ring--two" />
            <span className="energy-orb__core">
              <span className="energy-orb__shine" />
              <span className="energy-orb__glint" />
            </span>
            <span className="energy-orb__satellite" />
            <span className="energy-orb__spark energy-orb__spark--one" />
            <span className="energy-orb__spark energy-orb__spark--two" />
          </span>
        </button>

        {!compact && (
          <Link
            to="/"
            aria-label="Tharun Aadhithya S A — home"
            className="group inline-flex flex-col leading-none"
          >
            <span className="font-display text-[0.92rem] tracking-tight text-foreground">
              Tharun Aadhithya
            </span>
            <span className="mt-1 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-muted-foreground">
              AI/ML • Software Developer
            </span>
          </Link>
        )}
      </div>

      <EnergyCollector open={gameOpen} onOpenChange={setGameOpen} />
    </>
  );
}
