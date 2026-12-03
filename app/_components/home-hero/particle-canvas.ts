type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
};

const linkDistance = 90;
const pointerDistance = 95;
const dotColor = "rgba(175, 187, 248, .52)";

/** Returns the cleanup for the frame loop, observer, and input listeners owned by this canvas. */
export function startParticles(canvas: HTMLCanvasElement, hero: HTMLElement) {
  const context = canvas.getContext("2d");
  if (!context) return;

  let width = 0;
  let height = 0;
  let scale = 0;
  let frame = 0;
  let previous = 0;
  let limit = 0;
  let points: Particle[] = [];
  let pointer: { x: number; y: number } | null = null;

  function point(x = Math.random() * width, y = Math.random() * height): Particle {
    return {
      x,
      y,
      vx: (Math.random() - .5) * 24,
      vy: (Math.random() - .5) * 24,
      radius: .7 + Math.random() * 1.4,
    };
  }

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const pixelScale = Math.min(window.devicePixelRatio || 1, 1.5);
    if (rect.width === width && rect.height === height && pixelScale === scale) return;

    width = rect.width;
    height = rect.height;
    scale = pixelScale;
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    context.setTransform(scale, 0, 0, scale, 0, 0);
    context.fillStyle = dotColor;
    context.lineWidth = .75;

    const narrow = width <= 576;
    const count = Math.min(narrow ? 18 : 52, Math.max(10, Math.round(width * height / 23_000)));
    limit = count + (narrow ? 4 : 8);
    points = Array.from({ length: count }, () => point());
  };

  function pointerPosition(event: MouseEvent) {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function move(event: PointerEvent) {
    if (event.pointerType === "mouse") pointer = pointerPosition(event);
  }

  function leave() {
    pointer = null;
  }

  function add(event: MouseEvent) {
    if (event.target instanceof Element && event.target.closest("button, a")) return;
    const { x, y } = pointerPosition(event);
    points.push(point(x, y), point(x, y));
    if (points.length > limit) points.splice(0, points.length - limit);
  }

  const draw = (now: number) => {
    // Limit travel on the first frame after the browser suspends or delays animation.
    const dt = previous ? Math.min((now - previous) / 1000, .04) : 0;
    previous = now;
    context.clearRect(0, 0, width, height);

    for (const p of points) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      if (pointer) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const distanceSquared = dx * dx + dy * dy;
        if (distanceSquared > 1 && distanceSquared < pointerDistance ** 2) {
          const distance = Math.sqrt(distanceSquared);
          const push = (1 - distance / pointerDistance) * 38 * dt / distance;
          p.x += dx * push;
          p.y += dy * push;
        }
      }

      if (p.x < 0 || p.x > width) p.vx = p.x < 0 ? Math.abs(p.vx) : -Math.abs(p.vx);
      if (p.y < 0 || p.y > height) p.vy = p.y < 0 ? Math.abs(p.vy) : -Math.abs(p.vy);
      p.x = Math.min(width, Math.max(0, p.x));
      p.y = Math.min(height, Math.max(0, p.y));
    }

    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      let links = 0;
      for (let j = i + 1; j < points.length && links < 2; j++) {
        const q = points[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const distanceSquared = dx * dx + dy * dy;
        if (distanceSquared >= linkDistance ** 2) continue;

        const opacity = .16 * (1 - Math.sqrt(distanceSquared) / linkDistance);
        context.strokeStyle = `rgba(150, 161, 244, ${opacity})`;
        context.beginPath();
        context.moveTo(p.x, p.y);
        context.lineTo(q.x, q.y);
        context.stroke();
        links++;
      }
    }

    context.beginPath();
    for (const p of points) {
      context.moveTo(p.x + p.radius, p.y);
      context.arc(p.x, p.y, p.radius, 0, 2 * Math.PI);
    }
    context.fill();
    frame = window.requestAnimationFrame(draw);
  };

  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  hero.addEventListener("pointermove", move);
  hero.addEventListener("pointerleave", leave);
  hero.addEventListener("click", add);
  frame = window.requestAnimationFrame(draw);

  return () => {
    window.cancelAnimationFrame(frame);
    observer.disconnect();
    hero.removeEventListener("pointermove", move);
    hero.removeEventListener("pointerleave", leave);
    hero.removeEventListener("click", add);
  };
}
