"use client";

import { useEffect, useRef, useState } from "react";

const phrases = [
  "Hello there! What can I do for you?",
  "I do front-end development", "I do mobile apps", "I do back-end development",
  "I do SEO", "I speak HTML5", "I speak CSS3", "I speak Sass",
  "I speak JavaScript/ES6", "I speak TypeScript", "I speak EJS", "I speak JSX",
  "I speak Flutter", "I speak SQL", "I speak NoSQL",
];
const staticText = phrases[0];

export function HeroMotion() {
  const [canAnimate, setCanAnimate] = useState(false);
  const [paused, setPaused] = useState(false);
  const [text, setText] = useState(staticText);
  const canvas = useRef<HTMLCanvasElement>(null);
  const running = canAnimate && !paused;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const update = () => setCanAnimate(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!running) return;
    let timer: number;
    let index = 0, length = 0, deleting = false;
    function tick() {
      const phrase = phrases[index];
      length += deleting ? -1 : 1;
      setText(phrase.slice(0, length));
      let delay = deleting ? 30 : 55;
      if (!deleting && length === phrase.length) {
        deleting = true;
        delay = 1800;
      } else if (deleting && length === 0) {
        index = (index + 1) % phrases.length;
        deleting = false;
        delay = 160;
      } else if (!deleting && index === 0 && length === "Hello there!".length) {
        delay = 500;
      }
      timer = window.setTimeout(tick, delay);
    }
    timer = window.setTimeout(tick, 1500);
    return () => window.clearTimeout(timer);
  }, [running]);

  useEffect(() => {
    if (!running || !canvas.current) return;
    return startParticles(canvas.current);
  }, [running]);

  return (
    <>
      {running && <canvas className="particles" ref={canvas} aria-hidden="true" />}
      <p className="hero-message">
        <svg className="chevron" aria-hidden="true" viewBox="0 0 16 16">
          <path d="M5 1l7 7-7 7-2-2 5-5-5-5z" />
        </svg>
        <span className="sr-only">Front-end, mobile, and back-end development.</span>
        <span aria-hidden="true">{running ? text : staticText}{running && <span className="cursor">_</span>}</span>
      </p>
      {canAnimate && (
        <button className="motion-control" type="button" onClick={() => setPaused(!paused)}>
          {paused ? "Play animation" : "Pause animation"}
        </button>
      )}
    </>
  );
}

type Particle = { x: number; y: number; vx: number; vy: number; radius: number };

/** Owns the canvas frame loop and all listeners for one active hero instance. */
function startParticles(canvas: HTMLCanvasElement): () => void {
  const context = canvas.getContext("2d");
  const hero = canvas.closest(".hero");
  if (!context || !hero) return () => {};
  let width = 0, height = 0, frame = 0, previous = 0;
  let points: Particle[] = [];
  let pointer: { x: number; y: number } | null = null;
  const point = (x = Math.random() * width, y = Math.random() * height): Particle => ({
    x, y, vx: (Math.random() - .5) * 112, vy: (Math.random() - .5) * 112,
    radius: .75 + Math.random() * 3.5,
  });

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    context!.setTransform(scale, 0, 0, scale, 0, 0);
    const count = Math.max(16, Math.min(115, Math.round(width * height / 10_000)));
    points = Array.from({ length: count }, () => point());
  }

  function pointerPosition(event: PointerEvent | MouseEvent) {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }
  function move(event: PointerEvent) {
    if (event.pointerType === "mouse") pointer = pointerPosition(event);
  }
  function leave() { pointer = null; }
  function add(event: MouseEvent) {
    if (event.target instanceof Element && event.target.closest("button, a")) return;
    const { x, y } = pointerPosition(event);
    points.push(...Array.from({ length: 4 }, () => point(x, y)));
    if (points.length > 135) points.splice(0, points.length - 135);
  }

  function draw(now: number) {
    const dt = previous ? Math.min((now - previous) / 1000, .04) : 0;
    previous = now;
    const ctx = context!;
    ctx.clearRect(0, 0, width, height);
    for (const p of points) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (pointer) {
        const dx = p.x - pointer.x, dy = p.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 1 && distance < 150) {
          const push = (1 - distance / 150) * 195 * dt / distance;
          p.x += dx * push;
          p.y += dy * push;
        }
      }
      if (p.x < 0 || p.x > width) p.vx = p.x < 0 ? Math.abs(p.vx) : -Math.abs(p.vx);
      if (p.y < 0 || p.y > height) p.vy = p.y < 0 ? Math.abs(p.vy) : -Math.abs(p.vy);
      p.x = Math.min(width, Math.max(0, p.x));
      p.y = Math.min(height, Math.max(0, p.y));
    }
    ctx.lineWidth = 1;
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      for (let j = i + 1; j < points.length; j++) {
        const q = points[j], dx = p.x - q.x, dy = p.y - q.y, square = dx * dx + dy * dy;
        if (square >= 22500) continue;
        ctx.strokeStyle = "rgba(255,255,255," + .5 * (1 - Math.sqrt(square) / 150) + ")";
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
      }
      ctx.fillStyle = "rgba(255,255,255,.5)";
      ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, 2 * Math.PI); ctx.fill();
    }
    frame = window.requestAnimationFrame(draw);
  }

  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  hero.addEventListener("pointermove", move as EventListener);
  hero.addEventListener("pointerleave", leave);
  hero.addEventListener("click", add as EventListener);
  frame = window.requestAnimationFrame(draw);
  return () => {
    observer.disconnect();
    window.cancelAnimationFrame(frame);
    hero.removeEventListener("pointermove", move as EventListener);
    hero.removeEventListener("pointerleave", leave);
    hero.removeEventListener("click", add as EventListener);
  };
}
