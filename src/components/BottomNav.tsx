import { NavLink } from 'react-router-dom';
import Icon from './Icon';

const items = [
  { to: '/', label: 'Home', icon: 'home', end: true },
  { to: '/lessen', label: 'Lessen', icon: 'book' },
  { to: '/oefenen', label: 'Oefenen', icon: 'target' },
  { to: '/kaarten', label: 'Kaarten', icon: 'cards' },
  { to: '/meer', label: 'Meer', icon: 'menu' }
];

export default function BottomNav() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200/70 bg-white/95 backdrop-blur safe-bottom"
      aria-label="Hoofdmenu"
    >
      <ul className="mx-auto flex max-w-xl justify-around px-2">
        {items.map((it) => (
          <li key={it.to} className="flex-1">
            <NavLink
              to={it.to}
              end={it.end}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-semibold ${
                  isActive ? 'text-lagoon-600' : 'text-slate-400'
                }`
              }
            >
              <Icon name={it.icon} className="h-6 w-6" />
              {it.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
