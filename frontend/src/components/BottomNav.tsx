import type { ViewId } from '../models/types';

interface BottomNavProps {
  view: ViewId;
  onChange: (view: ViewId) => void;
}

const items: { id: ViewId; label: string }[] = [
  { id: 'today', label: 'Today' },
  { id: 'history', label: 'History' },
  { id: 'settings', label: 'Settings' },
];

export function BottomNav({ view, onChange }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className={view === item.id ? 'active' : undefined}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}
