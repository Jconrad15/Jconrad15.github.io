(() => {
  const cards = document.querySelectorAll(".project-grid .project-card");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const maxTilt = 3;

  if (!cards.length || !finePointer.matches || reducedMotion.matches) return;

  cards.forEach((card) => {
    let pointerX = 0;
    let pointerY = 0;
    let frameId = null;

    const resetTilt = () => {
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
        frameId = null;
      }
      card.classList.remove("is-tilting");
      card.style.removeProperty("--tilt-x");
      card.style.removeProperty("--tilt-y");
    };

    card.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      card.classList.add("is-tilting");
      pointerX = event.clientX;
      pointerY = event.clientY;

      if (frameId !== null) return;
      frameId = requestAnimationFrame(() => {
        frameId = null;
        const bounds = card.getBoundingClientRect();
        const horizontal = Math.max(0, Math.min(1, (pointerX - bounds.left) / bounds.width));
        const vertical = Math.max(0, Math.min(1, (pointerY - bounds.top) / bounds.height));
        const tiltX = (0.5 - vertical) * maxTilt * 2;
        const tiltY = (horizontal - 0.5) * maxTilt * 2;
        card.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
        card.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
      });
    });

    card.addEventListener("pointerleave", resetTilt);
    card.addEventListener("pointercancel", resetTilt);
  });
})();