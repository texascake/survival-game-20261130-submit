// input.js — keyboard + mouse, one place. The game reads `input` each frame;
// nothing here knows about game rules.
export function createInput(canvas) {
  const input = {
    up: false, down: false, left: false, right: false, run: false,
    mouseX: 640, mouseY: 360, mouseDown: false, clicked: false,
    // Edge-triggered keys, consumed by main.js each frame.
    pressed: new Set(),
  };
  const KEYMAP = {
    KeyW: 'up', ArrowUp: 'up',
    KeyS: 'down', ArrowDown: 'down',
    KeyA: 'left', ArrowLeft: 'left',
    KeyD: 'right', ArrowRight: 'right',
    ShiftLeft: 'run', ShiftRight: 'run',
  };
  window.addEventListener('keydown', (e) => {
    if (KEYMAP[e.code] !== undefined) { input[KEYMAP[e.code]] = true; e.preventDefault(); }
    if (!e.repeat) input.pressed.add(e.code);
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
  });
  window.addEventListener('keyup', (e) => {
    if (KEYMAP[e.code] !== undefined) input[KEYMAP[e.code]] = false;
  });
  canvas.addEventListener('mousemove', (e) => {
    const r = canvas.getBoundingClientRect();
    input.mouseX = (e.clientX - r.left) * (canvas.width / r.width);
    input.mouseY = (e.clientY - r.top) * (canvas.height / r.height);
  });
  canvas.addEventListener('mousedown', (e) => {
    input.mouseDown = true;
    input.clicked = true;
    const r = canvas.getBoundingClientRect();
    input.mouseX = (e.clientX - r.left) * (canvas.width / r.width);
    input.mouseY = (e.clientY - r.top) * (canvas.height / r.height);
  });
  window.addEventListener('mouseup', () => { input.mouseDown = false; });
  window.addEventListener('blur', () => {
    input.up = input.down = input.left = input.right = input.run = false;
    input.pressed.clear();
    input.clicked = false;
  });
  return input;
}

/** Was `code` pressed since the last frame? Consumes it. */
export function wasPressed(input, code) {
  if (input.pressed.has(code)) { input.pressed.delete(code); return true; }
  return false;
}

/** Clear all edge presses (e.g. when a panel opens). */
export function clearPressed(input) {
  input.pressed.clear();
  input.clicked = false;
}
