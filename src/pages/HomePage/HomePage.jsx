import { Header } from '../../widgets/Header/Header';
import { Footer } from '../../widgets/Footer/Footer';
import { Button } from '../../shared/ui/Button/Button';
import { CourseCard } from '../../features/courses/CourseCard';
import styles from './HomePage.module.css';

const BEGINNER_COURSES = [
  {
    id: 'figma-ui-ux',
    level: 'For beginners',
    title: 'Основи UI/UX дизайну у Figma',
    description:
      'Навчіться створювати інтерфейси, дизайн-системи та інтерактивні прототипи з нуля',
    lessonsCount: '5 уроків',
    duration: '3 тижні',
    imageUrl: `${import.meta.env.BASE_URL}images/course-figma.png`,
  },
  {
    id: 'html-css',
    level: 'For beginners',
    title: 'Основи верстки: HTML та CSS',
    description:
      'Опануйте сучасну семантичну верстку, Flexbox, Grid та адаптацію сайтів під мобільні пристрої',
    lessonsCount: '10 уроків',
    duration: '4 тижні',
    imageUrl: `${import.meta.env.BASE_URL}images/course-html.png`,
  },
  {
    id: 'graphic-design',
    level: 'For beginners',
    title: 'Графічний дизайн та айдентика',
    description:
      'Розробіть свій перший логотип, підберіть шрифтові пари та створіть брендбук з нуля',
    lessonsCount: '6 уроків',
    duration: '3 тижні',
    imageUrl: `${import.meta.env.BASE_URL}images/course-graphic.png`,
  },
];

export function HomePage() {
  return (
    <div id="home" className={styles.page}>
      <Header />

      <main className={styles.main}>
        {/* 1. Hero Section із фоновим зображенням з макета */}
         <section
         className={styles.hero}
         style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}images/hero-bg.jpg)`,
          }}
          >
          <div className={styles.heroOverlay} />

          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Master New Skills Online</h1>
            <p className={styles.heroSubtitle}>
              Learn from industry experts at your own pace with hands-on
              projects and build a career you truly love.
            </p>
            <div className={styles.heroAction}>
              <Button variant="primary" fullWidth>
                Let&apos;s get started
              </Button>
            </div>
          </div>

          <div className={styles.heroBottomFade} />
        </section>

        {/* 2. Courses Section */}
        <section id="courses" className={styles.section}>
          <h2 className={styles.sectionHeading}>For beginners</h2>

          <div className={styles.coursesGrid}>
            {BEGINNER_COURSES.map((course) => (
              <CourseCard
                key={course.id}
                level={course.level}
                title={course.title}
                description={course.description}
                lessonsCount={course.lessonsCount}
                duration={course.duration}
                imageUrl={course.imageUrl}
                action={
                  <Button variant="primary" size="sm">
                    Learn more
                  </Button>
                }
              />
            ))}
          </div>
        </section>

        {/* 3. About Section */}
        <section id="about" className={styles.section}>
          <div className={styles.aboutGrid}>
            <img
              src={`${import.meta.env.BASE_URL}images/about-team.jpg`}
              alt="Студенти навчаються на платформі SkillFlow"
              className={styles.aboutImage}
            />

            <div className={styles.aboutContent}>
              <h2 className={styles.aboutTitle}>Про платформу SkillFlow</h2>
              <p className={styles.aboutText}>
                Ми віримо, що якісна освіта має бути простою, доступною та
                орієнтованою на результат. Кожен курс на нашій платформі
                розбитий на логічні короткі модулі, які легко поєднувати з
                роботою чи навчанням, не перевантажуючи себе складними термінами
                з першого дня.
              </p>
              <p className={styles.aboutText}>
                Приєднуйтеся до спільноти студентів, обирайте актуальний напрям
                у каталозі та зробіть перший крок до нової кар&apos;єри вже
                сьогодні.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}