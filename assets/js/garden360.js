// Solis Bloom — Native 1:1 Pixel-Sharp Seamless 360° Panoramic Garden Track
// Zero spherical warping • Zero upscaling blur • Smooth drag, touch & inertia

(function () {
  const stage = document.getElementById("panStage");
  const track = document.getElementById("panTrack");
  const hero = document.getElementById("heroSection");
  const angleEl = document.getElementById("panAngle");
  const btnImmerse = document.getElementById("btnImmerse");
  const btnExitImmerse = document.getElementById("btnExitImmerse");
  const btnAuto = document.getElementById("btnAuto");
  const btnReset = document.getElementById("btnReset");

  if (!stage || !track) return;

  const slides = track.querySelectorAll(".pan-slide");
  let slideWidth = 0;

  // Offset 0 frames the primary off-center sunflowers right in the right half of the hero!
  let offset = 0;
  let targetOffset = 0;
  let velocity = 0;
  let isDragging = false;
  let lastX = 0;
  let autoGlide = false; // Calm editorial default — click "Tự chuyển động" or drag freely!
  let isImmersive = false;

  function measure() {
    if (slides.length && slides[0].offsetWidth > 0) {
      slideWidth = slides[0].offsetWidth;
    }
  }

  slides.forEach((img) => {
    if (img.complete) measure();
    else img.addEventListener("load", measure);
  });
  window.addEventListener("resize", measure);

  function wrapOffset(val) {
    if (slideWidth <= 0) return 0;
    return ((val % slideWidth) + slideWidth) % slideWidth;
  }

  function onDown(x) {
    isDragging = true;
    lastX = x;
    velocity = 0;
    stage.classList.add("dragging");
  }

  function onMove(x) {
    if (!isDragging) return;
    const dx = x - lastX;
    lastX = x;
    targetOffset -= dx * 1.15;
    velocity = -dx * 0.4;
  }

  function onUp() {
    if (!isDragging) return;
    isDragging = false;
    stage.classList.remove("dragging");
    targetOffset += velocity * 6;
  }

  const surface = hero || stage;
  surface.addEventListener("mousedown", (e) => {
    if (e.target.closest("a, button")) return;
    onDown(e.clientX);
  });
  window.addEventListener("mousemove", (e) => onMove(e.clientX));
  window.addEventListener("mouseup", onUp);

  surface.addEventListener(
    "touchstart",
    (e) => {
      if (e.target.closest("a, button")) return;
      if (e.touches.length === 1) onDown(e.touches[0].clientX);
    },
    { passive: true }
  );
  window.addEventListener(
    "touchmove",
    (e) => {
      if (isDragging && e.touches.length === 1) onMove(e.touches[0].clientX);
    },
    { passive: true }
  );
  window.addEventListener("touchend", onUp);

  function setImmersive(state) {
    isImmersive = state;
    if (hero) hero.classList.toggle("immersive", state);
    if (btnImmerse) btnImmerse.setAttribute("aria-pressed", String(state));
  }

  if (btnImmerse) btnImmerse.addEventListener("click", () => setImmersive(!isImmersive));
  if (btnExitImmerse) btnExitImmerse.addEventListener("click", () => setImmersive(false));

  if (btnAuto) {
    btnAuto.addEventListener("click", () => {
      autoGlide = !autoGlide;
      btnAuto.textContent = autoGlide ? "Tạm dừng" : "Tự xoay";
    });
  }

  if (btnReset) {
    btnReset.addEventListener("click", () => {
      autoGlide = false;
      if (btnAuto) btnAuto.textContent = "Tự xoay";
      targetOffset = 0;
    });
  }

  function tick() {
    if (slideWidth === 0) measure();

    if (autoGlide && !isDragging && slideWidth > 0) {
      targetOffset += 0.55;
    }

    offset += (targetOffset - offset) * 0.10;

    if (slideWidth > 0) {
      const wrapped = wrapOffset(offset);
      track.style.transform = `translate3d(${-wrapped.toFixed(2)}px, 0, 0)`;

      if (angleEl) {
        const deg = Math.round((wrapped / slideWidth) * 360) % 360;
        angleEl.textContent = `${deg}°`;
      }
    }

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
})();
