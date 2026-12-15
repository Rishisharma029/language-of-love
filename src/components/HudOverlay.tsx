import React from 'react';
import { PHASES, TOTAL_DURATION, type PhaseId, type TimelineSnapshot } from '../graphics/timeline';
import type { HoveredPhrase } from './RoseCanvas';

interface HudOverlayProps {
  snapshot: TimelineSnapshot;
  isPlaying: boolean;
  isReady: boolean;
  hoveredPhrase: HoveredPhrase | null;
  onTogglePlay: () => void;
  onReplay: () => void;
  onSeek: (timeSec: number) => void;
}

function formatTimer(seconds: number): string {
  const clamped = Math.max(0, Math.min(TOTAL_DURATION, Math.floor(seconds)));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const HudOverlay: React.FC<HudOverlayProps> = ({
  snapshot,
  isPlaying,
  isReady,
  hoveredPhrase,
  onTogglePlay,
  onReplay,
  onSeek,
}) => {
  const phaseOrder: PhaseId[] = ['bud', 'stem', 'bloom', 'quote'];
  const activeIdx = phaseOrder.indexOf(snapshot.activePhase);

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    onSeek(frac * TOTAL_DURATION);
  };

  return (
    <div className="hud-root">
      {/* Ultra-subtle top bar */}
      <header className="hud-top-bar">
        <span>Language_of_Love — React · Three.js</span>
      </header>

      {/* Subtle creator mark */}
      <div className="hud-signature" aria-label="Creator signature">
        <span className="sig-muted">made by </span>
        <span className="sig-name">Rishi Sharma</span>
      </div>

      {/* Top-Left Telemetry Counter */}
      <aside className="hud-telemetry" aria-label="Telemetry">
        <div className="telemetry-block">
          <div className="telemetry-label">sentences</div>
          <div className="telemetry-value-row">
            <span className="telemetry-value">
              {snapshot.sentenceCount.toLocaleString('en-US')}
            </span>
            <span className="telemetry-total"> / 22,186</span>
          </div>
        </div>

        <div className="telemetry-block">
          <div className="telemetry-label">languages</div>
          <div className="telemetry-value-row">
            <span className="telemetry-value">{snapshot.languageCount}</span>
            <span className="telemetry-total"> / 117</span>
          </div>
        </div>
      </aside>

      {/* Loading fade-in indicator while fonts & 4K atlas initialize (< 1s) */}
      {!isReady && (
        <div className="hud-initializing">
          <span>weaving 117 languages…</span>
        </div>
      )}

      {/* Act 4 Poetic Quote Reveal */}
      <div
        className="hud-quote"
        style={{
          opacity: snapshot.quoteOpacity,
          transform: `translate(-50%, ${(1 - snapshot.quoteOpacity) * 10}px)`,
        }}
        aria-hidden={snapshot.quoteOpacity < 0.05}
      >
        <p className="quote-line">Love has no language,</p>
        <p className="quote-line">yet every language knows how to express it.</p>
      </div>

      {/* Hover Tooltip in Free-Explore Mode */}
      {hoveredPhrase && (
        <div
          className="phrase-tooltip"
          style={{
            left: Math.min(window.innerWidth - 240, hoveredPhrase.x + 16),
            top: Math.max(16, hoveredPhrase.y - 44),
          }}
        >
          <span className="tooltip-lang">{hoveredPhrase.language.name}</span>
          <span
            className="tooltip-native"
            dir={hoveredPhrase.language.rtl ? 'rtl' : 'ltr'}
          >
            {hoveredPhrase.language.phrase}
          </span>
          <span className="tooltip-meaning">“I love you”</span>
        </div>
      )}

      {/* Bottom Timeline & Phase Bar */}
      <footer className="hud-bottom">
        <div
          className="timeline-track-hit"
          onClick={handleTrackClick}
          role="slider"
          aria-label="Animation timeline"
          aria-valuemin={0}
          aria-valuemax={TOTAL_DURATION}
          aria-valuenow={Number(snapshot.elapsed.toFixed(1))}
        >
          <div className="timeline-track">
            <div
              className="timeline-fill"
              style={{ width: `${snapshot.progress * 100}%` }}
            />
          </div>
        </div>

        <div className="timeline-meta-row">
          <div className="phase-list">
            {PHASES.map((phase, idx) => {
              const isCompletedOrActive = idx <= activeIdx;
              const isCurrent = phase.id === snapshot.activePhase;
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => onSeek(phase.startSec)}
                  className={`phase-btn ${isCurrent ? 'is-current' : ''} ${
                    isCompletedOrActive ? 'is-reached' : ''
                  }`}
                >
                  <span className="phase-dot" aria-hidden="true">
                    {isCompletedOrActive ? '●' : '○'}
                  </span>
                  <span>{phase.label}</span>
                </button>
              );
            })}
          </div>

          <div className="timeline-right">
            <div className="timeline-controls">
              <button
                type="button"
                className="ctrl-btn"
                onClick={snapshot.isComplete ? onReplay : onTogglePlay}
                title={snapshot.isComplete ? 'Replay' : isPlaying ? 'Pause' : 'Play'}
              >
                {snapshot.isComplete ? '↺ replay' : isPlaying ? '❚❚ pause' : '▶ play'}
              </button>
              {!snapshot.isComplete && snapshot.elapsed > 0.5 && (
                <button
                  type="button"
                  className="ctrl-btn"
                  onClick={onReplay}
                  title="Restart from beginning"
                >
                  ↺
                </button>
              )}
            </div>
            <div className="timeline-timer">{formatTimer(snapshot.elapsed)}</div>
          </div>
        </div>
      </footer>
    </div>
  );
};
