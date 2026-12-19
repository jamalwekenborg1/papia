import { useProgress } from '../state/ProgressContext';

/** Oranje label voor vertalingen die nog gecontroleerd moeten worden. */
export default function ReviewFlag({ show, note, small }: { show?: boolean; note?: string; small?: boolean }) {
  const { progress } = useProgress();
  if (!show || !progress.settings.showReviewFlags) return null;
  return (
    <span
      title={note ?? 'Vertaling/spelling nog niet bevestigd – ter controle'}
      className={`inline-flex items-center gap-1 rounded-full bg-amber-100 font-semibold text-amber-800 ring-1 ring-amber-300 ${
        small ? 'px-1.5 py-0 text-[10px]' : 'px-2 py-0.5 text-xs'
      }`}
    >
      ⚠ controle
    </span>
  );
}
