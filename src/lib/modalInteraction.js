/** True when the event target is the backdrop element itself (safe to dismiss). */
export function isBackdropMouseDown(event) {
  return event.target === event.currentTarget;
}

/**
 * Backdrop dismiss handler: mousedown (not click) avoids stray clicks from native
 * `<select>` menus closing onto the backdrop.
 */
export function handleBackdropMouseDown(event, onClose) {
  if (!isBackdropMouseDown(event)) return;
  event.preventDefault();
  onClose();
}