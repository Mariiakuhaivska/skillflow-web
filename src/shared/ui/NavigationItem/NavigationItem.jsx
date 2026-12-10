import styles from './NavigationItem.module.css';

export function NavigationItem({
  children,
  href = '#',
  active = false,
  onClick,
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`${styles.item} ${active ? styles.active : ''}`}
    >
      {children}
    </a>
  );
}