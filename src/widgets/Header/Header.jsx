import { useState } from 'react';
import { NavigationItem } from '../../shared/ui/NavigationItem/NavigationItem';
import { Button } from '../../shared/ui/Button/Button';
import { ThemeToggle } from '../../features/theme-switcher/ThemeToggle';
import styles from './Header.module.css';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
          <a href="#home" className={styles.logo}>
            SkillFlow
          </a>

          {/* Десктопна навігація (1440px) */}
          <div className={styles.rightGroup}>
            <nav className={styles.desktopNav} aria-label="Головна навігація">
              <NavigationItem href="#about">About</NavigationItem>
              <NavigationItem href="#courses">Courses</NavigationItem>
              <NavigationItem href="#contacts">Contacts</NavigationItem>
            </nav>

            <div className={styles.desktopActions}>
              <ThemeToggle />
              <Button variant="secondary" size="sm">Log in</Button>
              <Button variant="primary" size="sm">Sign in</Button>
            </div>
          </div>

        {/* Мобільна панель (360px) */}
        <div className={styles.mobileControls}>
          <ThemeToggle />
          <button
            type="button"
            className={styles.burgerBtn}
            aria-label="Відкрити меню"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Мобільне меню Phone Overlay (як у макеті) */}
      {menuOpen && (
        <div className={styles.mobileOverlay} role="dialog" aria-modal="true">
          <div className={styles.mobileTop}>
            <a href="#home" className={styles.logo} onClick={() => setMenuOpen(false)}>
              SkillFlow
            </a>
            <button
              type="button"
              className={styles.closeBtn}
              aria-label="Закрити меню"
              onClick={() => setMenuOpen(false)}
            >
              ✕
            </button>
          </div>

          <nav className={styles.mobileNav}>
            <NavigationItem href="#home" onClick={() => setMenuOpen(false)}>Home</NavigationItem>
            <NavigationItem href="#courses" onClick={() => setMenuOpen(false)}>Courses</NavigationItem>
            <NavigationItem href="#about" onClick={() => setMenuOpen(false)}>About</NavigationItem>
            <NavigationItem href="#contacts" onClick={() => setMenuOpen(false)}>Contacts</NavigationItem>
          </nav>

          <div className={styles.mobileActions}>
            <Button variant="secondary" fullWidth>Log in</Button>
            <Button variant="primary" fullWidth>Sign in</Button>
          </div>
        </div>
      )}
    </header>
  );
}