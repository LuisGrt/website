import { HeroMotion } from "./hero-motion";

export default function Home() {
  const year = new Date().getUTCFullYear();
  return (
    <>
      <header className="site-header">
        <nav className="nav-container" aria-label="Main">
          <a className="site-brand" href="/" title="Go home">Luis Germán</a>
          <ul className="nav-items">
            <li><a href="#home" aria-current="page">Home</a></li>
            <li>About</li>
            <li>Skills</li>
            <li>Portfolio</li>
          </ul>
        </nav>
      </header>
      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-content">
            <h1 id="hero-title">Software Developer</h1>
            <HeroMotion />
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <p>Copyright © {year} Luis Germán</p>
        <p>Software Developer</p>
      </footer>
    </>
  );
}

