(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const isMobile = window.innerWidth <= 768;

  const flakes = isMobile ? 70 : 150;
  const colour = "rgba(255, 255, 255, 0.45)";

  const minSize = isMobile ? 6 : 11;
  const maxSize = isMobile ? 9 : 18;

  const minSpeed = isMobile ? 45 : 35;
  const maxSpeed = isMobile ? 95 : 85;

  const snowContainer = document.createElement("div");

  Object.assign(snowContainer.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    overflow: "hidden",
    zIndex: "1001",
  });

  document.body.appendChild(snowContainer);

  const stars = [];

  for (let i = 0; i < flakes; i++) {
    const star = document.createElement("div");

    star.textContent = "*";

    Object.assign(star.style, {
      position: "absolute",
      color: colour,
      fontSize: minSize + Math.random() * (maxSize - minSize) + "px",
      fontFamily: "monospace",
      lineHeight: "1",
      userSelect: "none",
      left: "0",
      top: "0",
      willChange: "transform",
    });

    snowContainer.appendChild(star);

    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;

    stars.push({
      element: star,
      x: x,
      y: y,
      fallSpeed: minSpeed + Math.random() * (maxSpeed - minSpeed),
      drift: (Math.random() - 0.5) * 25,
    });

    star.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  let lastTime = 0;

  function animate(timestamp) {
    const delta = lastTime ? Math.min((timestamp - lastTime) / 1000, 0.05) : 0;
    lastTime = timestamp;

    const width = window.innerWidth;
    const height = window.innerHeight;

    stars.forEach(function (star) {
      star.y += star.fallSpeed * delta;
      star.x += star.drift * delta;

      if (star.y > height) {
        star.y = -15;
        star.x = Math.random() * width;
      }

      if (star.x > width) star.x = 0;
      if (star.x < 0) star.x = width;

      star.element.style.transform =
        `translate3d(${star.x}px, ${star.y}px, 0)`;
    });

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
})();