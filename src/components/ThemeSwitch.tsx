import { ContrastIcon, MoonIcon, SunIcon } from 'lucide-animated';
import type { ThemePreference } from '../hooks/useTheme';
import { AnimatedIcon } from './AnimatedIcon';

const OPTIONS: { value: ThemePreference; label: string; icon: typeof SunIcon }[] = [
  { value: 'light', label: 'Tema claro', icon: SunIcon },
  { value: 'system', label: 'Tema del sistema', icon: ContrastIcon },
  { value: 'dark', label: 'Tema oscuro', icon: MoonIcon },
];

interface ThemeSwitchProps {
  theme: ThemePreference;
  onChange: (next: ThemePreference) => void;
}

export function ThemeSwitch({ theme, onChange }: ThemeSwitchProps) {
  return (
    <div
      role="group"
      aria-label="Tema de color"
      className="inline-flex items-center gap-1 rounded-[8px] border border-field p-1"
    >
      {OPTIONS.map((option) => {
        const active = theme === option.value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            aria-label={option.label}
            title={option.label}
            onClick={() => onChange(option.value)}
            className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[8px] transition-colors duration-150 ${
              active ? 'bg-solid text-on-solid' : 'text-graphite hover:text-ink'
            }`}
          >
            <AnimatedIcon icon={option.icon} size={16} />
          </button>
        );
      })}
    </div>
  );
}
