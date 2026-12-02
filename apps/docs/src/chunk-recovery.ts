const RELOAD_KEY = 'caustic:chunk-reload-at';
const COOLDOWN_MS = 30_000;
const CHUNK_ERROR_RE =
  /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module|Unable to preload CSS/i;

export function isChunkLoadError(error: unknown): boolean {
  return CHUNK_ERROR_RE.test(String(error));
}

export function triggerChunkReload(): boolean {
  try {
    const raw = window.sessionStorage.getItem(RELOAD_KEY);
    if (raw !== null) {
      const last = Number(raw);
      if (Number.isFinite(last) && Date.now() - last < COOLDOWN_MS) {
        return false;
      }
    }
    window.sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
    window.location.reload();
    return true;
  } catch {
    return false;
  }
}

export function installChunkRecovery(): void {
  window.addEventListener('vite:preloadError', (event: Event) => {
    if (triggerChunkReload()) {
      event.preventDefault();
    }
  });
}
