import { useCallback, useEffect, useMemo, useReducer, useRef } from "react";

import { ensureTracks } from "./project";
import { getProject, saveProject } from "./storage";
import type { Project } from "./types";

interface HistoryState {
  present: Project | null;
  past: Project[];
  future: Project[];
  loading: boolean;
  missing: boolean;
}

type Action =
  | { type: "load"; project: Project | null }
  | { type: "apply"; updater: (project: Project) => Project }
  | { type: "replace"; project: Project }
  | { type: "undo" }
  | { type: "redo" };

const HISTORY_LIMIT = 120;

function reducer(state: HistoryState, action: Action): HistoryState {
  switch (action.type) {
    case "load":
      return {
        present: action.project,
        past: [],
        future: [],
        loading: false,
        missing: action.project === null,
      };
    case "apply": {
      if (!state.present) return state;
      const next = action.updater(state.present);
      if (next === state.present) return state;
      return {
        ...state,
        present: next,
        past: [...state.past.slice(-HISTORY_LIMIT), state.present],
        future: [],
      };
    }
    case "replace":
      return { ...state, present: action.project };
    case "undo": {
      const previous = state.past[state.past.length - 1];
      if (!previous || !state.present) return state;
      return {
        ...state,
        present: previous,
        past: state.past.slice(0, -1),
        future: [state.present, ...state.future].slice(0, HISTORY_LIMIT),
      };
    }
    case "redo": {
      const next = state.future[0];
      if (!next || !state.present) return state;
      return {
        ...state,
        present: next,
        past: [...state.past, state.present].slice(-HISTORY_LIMIT),
        future: state.future.slice(1),
      };
    }
    default:
      return state;
  }
}

export function useEditor(projectId: string) {
  const [state, dispatch] = useReducer(reducer, {
    present: null,
    past: [],
    future: [],
    loading: true,
    missing: false,
  });
  const saveTimer = useRef<number | null>(null);

  useEffect(() => {
    const found = getProject(projectId);
    dispatch({ type: "load", project: found ? ensureTracks(found) : null });
  }, [projectId]);

  useEffect(() => {
    if (!state.present) return;
    if (saveTimer.current) window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => {
      if (state.present) saveProject(state.present);
    }, 400);
    return () => {
      if (saveTimer.current) window.clearTimeout(saveTimer.current);
    };
  }, [state.present]);

  const apply = useCallback((updater: (project: Project) => Project) => {
    dispatch({ type: "apply", updater });
  }, []);

  const replace = useCallback((project: Project) => {
    dispatch({ type: "replace", project });
  }, []);

  const undo = useCallback(() => dispatch({ type: "undo" }), []);
  const redo = useCallback(() => dispatch({ type: "redo" }), []);

  return useMemo(
    () => ({
      project: state.present,
      loading: state.loading,
      missing: state.missing,
      canUndo: state.past.length > 0,
      canRedo: state.future.length > 0,
      apply,
      replace,
      undo,
      redo,
    }),
    [
      state.present,
      state.loading,
      state.missing,
      state.past.length,
      state.future.length,
      apply,
      replace,
      undo,
      redo,
    ],
  );
}
