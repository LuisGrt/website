"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./home-hero.module.css";
import { startParticles } from "./particle-canvas";
import { useTypewriter } from "./use-typewriter";

export function HeroMotion() {
  const [canAnimate, setCanAnimate] = useState(false);
  const [paused, setPaused] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const running = canAnimate && !paused;
  const text = useTypewriter(running);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const update = () => setCanAnimate(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const element = canvas.current;
    const hero = element?.closest("section");
    if (!running || !element || !hero) return;
    return startParticles(element, hero);
  }, [running]);

  return (
    <>
      {running && <canvas className={styles.particles} ref={canvas} aria-hidden="true" />}
      <p className={styles.heroMessage}>
        <svg className={styles.chevron} aria-hidden="true" viewBox="0 0 16 16">
          <path d="M5 1l7 7-7 7-2-2 5-5-5-5z" />
        </svg>
        <span className={styles.srOnly}>Front-end, mobile, and back-end development.</span>
        <span aria-hidden="true">{text}{running && <span className={styles.cursor}>_</span>}</span>
      </p>
      {canAnimate && (
        <button className={styles.motionControl} type="button" onClick={() => setPaused((value) => !value)}>
          {paused ? "Play animation" : "Pause animation"}
        </button>
      )}
    </>
  );
}
