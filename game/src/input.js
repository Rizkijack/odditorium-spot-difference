/**
 * Pointer and keyboard: a click on either picture becomes a click at that
 * picture's own coordinates (the canvases are drawn at PANEL size and may be
 * shown at another), and H and R stand for the hint and restart buttons.
 */

/** Call `onPanelClick(x, y)` for clicks on any of `canvases`, in panel pixels. */
export function attachInput(canvases, onPanelClick) {
  for (const canvas of canvases) {
    canvas.addEventListener('click', (event) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const x = ((event.clientX - rect.left) / rect.width) * canvas.width;
      const y = ((event.clientY - rect.top) / rect.height) * canvas.height;
      onPanelClick(x, y);
    });
  }
  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    const key = event.key.toLowerCase();
    if (key === 'h') document.getElementById('hint-btn')?.click();
    if (key === 'r') document.getElementById('restart-btn')?.click();
  });
}
