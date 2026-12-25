import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import { useInstallPrompt } from '../lib/install';

const links = [
  { to: '/gespreksbasis', icon: 'chat', label: 'Gespreksbasis', sub: 'Een gesprek beginnen en terugpraten' },
  { to: '/grammatica', icon: 'lightbulb', label: 'Grammatica', sub: 'Uitleg en ezelsbruggetjes' },
  { to: '/zinsbouw', icon: 'cards', label: 'Zinsbouw', sub: 'Zo bouw je een zin – stap voor stap' },
  { to: '/ezelsbruggetjes', icon: 'star', label: 'Ezelsbruggetjes', sub: 'Geheugensteuntjes, kaarten en quiz' },
  { to: '/oefen/grammar', icon: 'target', label: 'Grammatica-training', sub: 'Invullen, goed of fout, ombouwen' },
  { to: '/gesprekken', icon: 'chat', label: 'Gesprekken', sub: 'Praktische vakantiegesprekken' },
  { to: '/audio', icon: 'music', label: 'Audio', sub: 'MP3-speler met herhalen' },
  { to: '/voortgang', icon: 'chart', label: 'Voortgang & instellingen', sub: 'XP, streak, back-up' },
  { to: '/controle', icon: 'flag', label: 'Ter controle', sub: 'Twijfelachtige vertalingen' }
];

export default function MorePage() {
  const { canInstall, install, isIos, installed } = useInstallPrompt();
  return (
    <div>
      <PageHeader title="Meer" />
      <div className="grid gap-3">
        {links.map((l) => (
          <Link key={l.to} to={l.to} className="card flex items-center gap-4 !p-4 transition active:scale-[0.99]" data-testid="more-link">
            <span className="rounded-xl bg-lagoon-50 p-2.5 text-lagoon-600">
              <Icon name={l.icon} />
            </span>
            <span className="flex-1">
              <span className="block font-semibold">{l.label}</span>
              <span className="block text-sm text-slate-500">{l.sub}</span>
            </span>
          </Link>
        ))}
      </div>

      <section className="card mt-6">
        <h2 className="font-bold">📲 Installeer Papia</h2>
        {installed ? (
          <p className="mt-1 text-sm text-slate-600">Papia is geïnstalleerd en werkt ook offline.</p>
        ) : canInstall ? (
          <button className="btn-primary mt-3 w-full" onClick={install}>
            Installeren op dit apparaat
          </button>
        ) : isIos ? (
          <p className="mt-1 text-sm text-slate-600">
            Op iPhone/iPad: open Papia in Safari, tik op <strong>Deel</strong> (vierkant met pijl) en kies <strong>Zet op beginscherm</strong>.
          </p>
        ) : (
          <p className="mt-1 text-sm text-slate-600">
            Op Android: open het browsermenu (⋮) en kies <strong>App installeren</strong> of <strong>Toevoegen aan startscherm</strong>.
          </p>
        )}
      </section>
      <p className="mt-6 text-center text-xs text-slate-400">Papia · Curaçaos Papiamentu · v1.0</p>
    </div>
  );
}
