import { useCallback, useEffect, useState } from "react";

import { deleteProject, loadProjects, saveProject } from "./storage";
import { uid } from "./time";
import type { Project } from "./types";

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [ready, setReady] = useState(false);

  const refresh = useCallback(() => {
    setProjects(loadProjects().sort((a, b) => b.updatedAt - a.updatedAt));
    setReady(true);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const remove = useCallback(
    (id: string) => {
      deleteProject(id);
      refresh();
    },
    [refresh],
  );

  const duplicate = useCallback(
    (id: string) => {
      const source = loadProjects().find((project) => project.id === id);
      if (!source) return;
      const copy: Project = {
        ...source,
        id: uid("prj"),
        name: `${source.name} (cópia)`,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        tracks: source.tracks.map((track) => ({
          ...track,
          id: uid("trk"),
          clips: track.clips.map((clip) => ({ ...clip, id: uid("clp") })),
        })),
      };
      saveProject(copy);
      refresh();
    },
    [refresh],
  );

  return { projects, ready, refresh, remove, duplicate };
}
