export class InputManager {
  constructor(domElement) {
    this.domElement = domElement;
    this.keys = new Set();
    this.keysPressed = new Set();
    this.mouseDX = 0;
    this.mouseDY = 0;
    this.pointerLocked = false;
    this.mouseButtonsDown = new Set();
    this.mouseButtonsPressed = new Set();
    this.wheelDelta = 0;

    domElement.addEventListener("click", () => {
      if (!this.pointerLocked) domElement.requestPointerLock();
    });

    document.addEventListener("pointerlockchange", () => {
      this.pointerLocked = document.pointerLockElement === domElement;
    });

    window.addEventListener("keydown", (e) => {
      const key = e.code;
      if (!this.keys.has(key)) this.keysPressed.add(key);
      this.keys.add(key);
      if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(key)) {
        e.preventDefault();
      }
    });
    window.addEventListener("keyup", (e) => {
      this.keys.delete(e.code);
    });

    window.addEventListener("mousemove", (e) => {
      if (this.pointerLocked) {
        this.mouseDX += e.movementX;
        this.mouseDY += e.movementY;
      }
    });

    window.addEventListener("mousedown", (e) => {
      if (!this.mouseButtonsDown.has(e.button)) this.mouseButtonsPressed.add(e.button);
      this.mouseButtonsDown.add(e.button);
    });
    window.addEventListener("mouseup", (e) => {
      this.mouseButtonsDown.delete(e.button);
    });
    window.addEventListener("contextmenu", (e) => e.preventDefault());
    window.addEventListener(
      "wheel",
      (e) => {
        this.wheelDelta += Math.sign(e.deltaY);
      },
      { passive: true }
    );
  }

  isDown(code) {
    return this.keys.has(code);
  }

  wasPressed(code) {
    return this.keysPressed.has(code);
  }

  isMouseDown(button) {
    return this.mouseButtonsDown.has(button);
  }

  wasMousePressed(button) {
    return this.mouseButtonsPressed.has(button);
  }

  consumeMouseDelta() {
    const d = { x: this.mouseDX, y: this.mouseDY };
    this.mouseDX = 0;
    this.mouseDY = 0;
    return d;
  }

  consumeWheel() {
    const w = this.wheelDelta;
    this.wheelDelta = 0;
    return w;
  }

  postUpdate() {
    this.keysPressed.clear();
    this.mouseButtonsPressed.clear();
  }
}
