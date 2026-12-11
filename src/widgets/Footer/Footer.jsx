import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer id="contacts" className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.contacts}>
          <h3 className={styles.title}>Where to find us</h3>
          <p className={styles.text}>Email: support@skillflow.ua</p>
          <p className={styles.text}>Телеграм: @skillflow_edu</p>
          <p className={styles.text}>Адреса: м. Київ, вул. Хрещатик, 22</p>
        </div>

        <div className={styles.legal}>
          <a href="#privacy" className={styles.link}>
            Політика конфіденційності
          </a>
          <p className={styles.text}>© 2026 SkillFlow. Всі права захищено.</p>
        </div>
      </div>
    </footer>
  );
}