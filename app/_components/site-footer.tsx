import styles from "./site-footer.module.css";

export function SiteFooter() {
  const year = new Date().getUTCFullYear();

  return (
    <footer className={styles.footer}>
      <p>Copyright © {year} Luis Germán</p>
      <p>Software Developer</p>
    </footer>
  );
}
