/**
 * Opens a rendered HTML email document in a new browser tab.
 * Uses a Blob URL so the preview keeps its own styles, fonts and hosted images
 * without needing a server route or touching the vault's own DOM.
 */
export function openHtmlInNewTab(html: string): boolean {
  if (typeof window === 'undefined') return false;

  const blob = new Blob([html || ''], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  let win: Window | null = null;
  try {
    win = window.open(url, '_blank');
    if (win) {
      try { win.opener = null; } catch { /* cross-origin window */ }
    }
  } catch {
    win = null;
  }

  // Keep the URL alive long enough for the new tab to finish loading.
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
  return !!win;
}
