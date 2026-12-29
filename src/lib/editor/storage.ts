import type { Project } from "./types";

const PROJECTS_KEY = "fotograma.projects.v1";
const MEDIA_DB = "fotograma-media";
const MEDIA_STORE = "blobs";

function hasWindow(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function loadProjects(): Project[] {
  if (!hasWindow()) return [];
  try {
    const raw = window.localStorage.getItem(PROJECTS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as Project[];
  } catch {
    return [];
  }
}

export function getProject(id: string): Project | null {
  return loadProjects().find((project) => project.id === id) ?? null;
}

export function saveProject(project: Project): void {
  if (!hasWindow()) return;
  const projects = loadProjects();
  const index = projects.findIndex((item) => item.id === project.id);
  if (index >= 0) {
    projects[index] = project;
  } else {
    projects.unshift(project);
  }
  try {
    window.localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
  } catch {
    // storage cheio: mantém o app funcionando em memória
  }
}

export function deleteProject(id: string): void {
  if (!hasWindow()) return;
  const projects = loadProjects().filter((project) => project.id !== id);
  window.localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
}

export function projectStorageBytes(): number {
  if (!hasWindow()) return 0;
  return (window.localStorage.getItem(PROJECTS_KEY) ?? "").length;
}

function openMediaDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(MEDIA_DB, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(MEDIA_STORE)) {
        db.createObjectStore(MEDIA_STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function putMedia(id: string, blob: Blob): Promise<void> {
  if (typeof indexedDB === "undefined") return;
  const db = await openMediaDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(MEDIA_STORE, "readwrite");
    tx.objectStore(MEDIA_STORE).put(blob, id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

export async function getMedia(id: string): Promise<Blob | null> {
  if (typeof indexedDB === "undefined") return null;
  const db = await openMediaDb();
  const blob = await new Promise<Blob | null>((resolve, reject) => {
    const tx = db.transaction(MEDIA_STORE, "readonly");
    const request = tx.objectStore(MEDIA_STORE).get(id);
    request.onsuccess = () => {
      const value: unknown = request.result;
      resolve(value instanceof Blob ? value : null);
    };
    request.onerror = () => reject(request.error);
  });
  db.close();
  return blob;
}

export async function deleteMedia(id: string): Promise<void> {
  if (typeof indexedDB === "undefined") return;
  const db = await openMediaDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(MEDIA_STORE, "readwrite");
    tx.objectStore(MEDIA_STORE).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}
