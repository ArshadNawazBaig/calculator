'use client';
import {useState} from 'react';
import {Star} from 'lucide-react';
import {useHydrated} from '@/lib/use-hydrated';
import {toggleFavorite, useWorkspace} from '@/lib/workspace/store';
import styles from './workspace.module.css';

export function FavoriteButton({slug, title, compact = false, className}: {slug: string; title: string; compact?: boolean; className?: string}) {
  const hydrated = useHydrated();
  const {data} = useWorkspace(), selected = data.favorites.includes(slug);
  const [failed, setFailed] = useState(false);
  return <span className={[compact ? styles.favoriteCompact : styles.favoriteWrap, className].filter(Boolean).join(' ')}>
    <button type="button" className={styles.favorite} disabled={!hydrated} aria-pressed={selected}
      aria-label={(selected ? `Remove ${title} from favorites` : `Add ${title} to favorites`)}
      onClick={() => setFailed(!toggleFavorite(slug).ok)}>
      <Star size={17} fill={selected ? 'currentColor' : 'none'} aria-hidden="true"/>
      {!compact && (selected ? 'Favorited' : 'Favorite')}
    </button>
    {failed && <span role="alert" className={styles.error}>Unable to save. Check browser storage or open My workspace.</span>}
  </span>;
}
