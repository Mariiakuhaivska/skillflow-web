import { Badge } from '../../shared/ui/Badge/Badge';
import styles from './CourseCard.module.css';

export function CourseCard({
  title,
  description,
  level,
  lessonsCount,
  duration,
  imageUrl,
  action,
}) {
  return (
    <article className={styles.card}>
      <img src={imageUrl} alt={title} className={styles.cover} />

      <div className={styles.body}>
        <Badge>{level}</Badge>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>

      <div className={styles.footer}>
        <span className={styles.meta}>
          {lessonsCount} • {duration}
        </span>
        {action}
      </div>
    </article>
  );
}