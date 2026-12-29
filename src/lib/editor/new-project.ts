import type { useNavigate } from "@tanstack/react-router";

import { createProject } from "./project";
import { saveProject } from "./storage";

/** Cria um projeto vazio, salva no dispositivo e abre o editor. */
export function createAndOpenProject(
  navigate: ReturnType<typeof useNavigate>,
  name = "Projeto sem nome",
) {
  const project = createProject(name);
  saveProject(project);
  void navigate({ to: "/editor/$projectId", params: { projectId: project.id } });
  return project;
}
