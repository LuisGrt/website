import { HeroMotion } from "./hero-motion";
import styles from "./home-hero.module.css";

export function HomeHero() {
  return (
    <section className={styles.hero} id="home" aria-labelledby="hero-title">
      <div className={styles.heroContent}>
        <h1 id="hero-title">Software Developer</h1>
        <HeroMotion />
      </div>
    </section>
  );
}
