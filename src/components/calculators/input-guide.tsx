import type {Mode} from '@/lib/calculators/types';
import styles from './input-guide.module.css';

/** Keep the selected method's assumptions beside the inputs, including in server HTML. */
export function InputGuide({mode, compact=false}: {mode: Mode; compact?: boolean}) {
  return <details key={mode.id} className={styles.guide} data-input-guide data-compact={compact || undefined}>
    <summary aria-label={compact ? `How it works: Formula and input guidance` : undefined}>{compact ? 'How it works' : 'Formula and input guidance'}</summary>
    <div>
      <p className={styles.title}>{mode.title}</p>
      <p className={styles.formula} dir="auto">{mode.formula}</p>
      <p>{mode.explanation}</p>
      {!!mode.notes?.length && <ul>{mode.notes.map(note => <li key={note}>{note}</li>)}</ul>}
    </div>
  </details>;
}
