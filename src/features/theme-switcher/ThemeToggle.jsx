import { useEffect, useState } from 'react';
import { Button } from '../../shared/ui/Button/Button';

export function ThemeToggle() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleToggle = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <Button variant="secondary" size="sm" onClick={handleToggle}>
      {theme === 'light' ? 'Dark' : 'Light'}
    </Button>
  );
}