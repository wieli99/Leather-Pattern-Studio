/** Return tool commands to the editor's established keyboard focus target. */
export function focusModelCanvas() {
  document
    .querySelector<HTMLCanvasElement>("[data-model-canvas]")
    ?.focus({ preventScroll: true });
}
