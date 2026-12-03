import styles from "./site-header.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <nav className={styles.navContainer} aria-label="Main">
        <a className={styles.brand} href="/" title="Go home">Luis Germán</a>
        <ul className={styles.navItems}>
          <li><a href="#home" aria-current="page">Home</a></li>
          <li>About</li>
          <li>Skills</li>
          <li>Portfolio</li>
        </ul>
      </nav>
    </header>
  );
}
