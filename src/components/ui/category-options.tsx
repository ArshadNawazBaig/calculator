import type {ReactNode} from 'react';
import Link from '@/components/document-link';
import {Icon} from './icon';
import styles from './category-options.module.css';

type CategoryOptionProps = {
  icon: string;
  label: string;
  count: number;
} & (
  | {href: string; current?: 'page' | 'location'}
  | {pressed: boolean; disabled: boolean; controls: string; onSelect: () => void}
);

const shortLabels: Record<string, string> = {
  students: 'Students',
  health: 'Health',
  'spin-wheels': 'Wheels',
  time: 'Time',
};

export function CategoryOptions({children}: {children: ReactNode}) {
  return <ul className={styles.options}>{children}</ul>;
}

export function CategoryOption({icon, label, count, ...control}: CategoryOptionProps) {
  const short = shortLabels[icon];
  const content = (
    <>
      <Icon name={icon} size={21}/>
      <span className={styles.count} aria-hidden="true">{count}</span>
      <span className={styles.label} data-category={icon}>
        {short && short !== label ? (
          <>
            <span className={styles.full}>{label}</span>
            <span className={styles.short}>{short}</span>
          </>
        ) : label}
      </span>
    </>
  );
  const attributes = {
    className: styles.option,
    'aria-label': label,
    'aria-description': `${count} ${count === 1 ? 'tool' : 'tools'}`,
  };
  return (
    <li>
      {'href' in control ? (
        <Link {...attributes} href={control.href} aria-current={control.current}>{content}</Link>
      ) : (
        <button {...attributes} type="button" aria-pressed={control.pressed} disabled={control.disabled}
          aria-controls={control.controls} onClick={control.onSelect}>
          {content}
        </button>
      )}
    </li>
  );
}
