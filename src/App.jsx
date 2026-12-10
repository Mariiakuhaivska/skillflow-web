import { useState } from 'react';
import { Button } from './shared/ui/Button/Button';

export default function App() {
  const [theme, setTheme] = useState('light');
  const [clickCount, setClickCount] = useState(0);

  const handleToggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  return (
    <div
      style={{
        padding: 'var(--space-32)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-24)',
        maxWidth: 'var(--container-max-width)',
      }}
    >
      <div>
        <Button variant="secondary" size="sm" onClick={handleToggleTheme}>
          Перемкнути тему (зараз: {theme})
        </Button>
      </div>

      {/* Перевірка варіанту Primary */}
      <div style={{ display: 'flex', gap: 'var(--space-16)', alignItems: 'center', flexWrap: 'wrap' }}>
        <Button variant="primary" onClick={() => setClickCount((c) => c + 1)}>
          Join Course (кліків: {clickCount})
        </Button>

        <Button variant="primary" size="sm">
          Sign in (sm)
        </Button>

        <Button variant="primary" disabled>
          Disabled Primary
        </Button>
      </div>

      {/* Перевірка варіанту Secondary */}
      <div style={{ display: 'flex', gap: 'var(--space-16)', alignItems: 'center', flexWrap: 'wrap' }}>
        <Button variant="secondary">
          Log in
        </Button>

        <Button variant="secondary" size="sm">
          Secondary (sm)
        </Button>

        <Button variant="secondary" disabled>
          Disabled Secondary
        </Button>
      </div>

      {/* Перевірка fullWidth */}
      <div style={{ maxWidth: '320px' }}>
        <Button variant="primary" fullWidth>
          Full Width Button
        </Button>
      </div>
    </div>
  );
}