import { clamp } from "./time";
import type { Project } from "./types";
import { useCallback, useEffect, useRef, useState } from "react";

export function usePlayback(project: Project | null, duration: number) {
  const [time, setTimeState] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [loop, setLoop] = useState(false);
  const timeRef = useRef(0);

  const seek = useCallback(
    (value: number) => {
      const next = clamp(value, 0, Math.max(0.001, duration));
      timeRef.current = next;
      setTimeState(next);
    },
    [duration],
  );

  useEffect(() => {
    if (timeRef.current > duration) {
      seek(duration);
    }
  }, [duration, seek]);

  useEffect(() => {
    if (!playing || !project) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const delta = (now - last) / 1000;
      last = now;
      const next = timeRef.current + delta;
      if (next >= duration) {
        if (loop) {
          timeRef.current = 0;
          setTimeState(0);
        } else {
          timeRef.current = duration;
          setTimeState(duration);
          setPlaying(false);
          return;
        }
      } else {
        timeRef.current = next;
        setTimeState(next);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, duration, loop, project]);

  const toggle = useCallback(() => {
    setPlaying((current) => {
      if (!current && timeRef.current >= duration - 0.02) {
        timeRef.current = 0;
        setTimeState(0);
      }
      return !current;
    });
  }, [duration]);

  return { time, seek, playing, setPlaying, toggle, loop, setLoop };
}
