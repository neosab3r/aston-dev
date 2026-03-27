import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <p className={styles.text}>
        © 2025 Posts App — Powered by JSONPlaceholder
      </p>
    </footer>
  );
};

export default Footer;