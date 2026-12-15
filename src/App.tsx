import React, { useCallback, useRef, useState } from 'react';
import { RoseCanvas, type HoveredPhrase } from './components/RoseCanvas';
import { HudOverlay } from './components/HudOverlay';
import { evaluateTimeline, type TimelineSnapshot } from './graphics/timeline';

export const App: React.FC = () => {
  const [snapshot, setSnapshot] = useState<TimelineSnapshot>(() => evaluateTimeline(0));
  const [isPlaying, setIsPlaying] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const [hoveredPhrase, setHoveredPhrase] = useState<HoveredPhrase | null>(null);
  const [seekVersion, setSeekVersion] = useState(0);
  const seekTimeRef = useRef<number | null>(null);

  const handleSeek = useCallback((timeSec: number) => {
    seekTimeRef.current = timeSec;
    setSeekVersion((v) => v + 1);
    setSnapshot(evaluateTimeline(timeSec));
    setHoveredPhrase(null);
    setIsPlaying(true);
  }, []);

  const handleReplay = useCallback(() => {
    handleSeek(0);
  }, [handleSeek]);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((p) => !p);
  }, []);

  const handleReady = useCallback(() => {
    setIsReady(true);
  }, []);

  return (
    <main className="app-viewport">
      <RoseCanvas
        isPlaying={isPlaying}
        seekVersion={seekVersion}
        seekTimeRef={seekTimeRef}
        onTimelineUpdate={setSnapshot}
        onHoverPhrase={setHoveredPhrase}
        onReady={handleReady}
      />
      <HudOverlay
        snapshot={snapshot}
        isPlaying={isPlaying}
        isReady={isReady}
        hoveredPhrase={hoveredPhrase}
        onTogglePlay={handleTogglePlay}
        onReplay={handleReplay}
        onSeek={handleSeek}
      />
    </main>
  );
};

export default App;
