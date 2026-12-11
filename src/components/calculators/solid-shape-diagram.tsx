import {ContentIllustration} from '@/components/illustrations/content-illustration';
import styles from './area-shapes.module.css';

export function SolidShapeDiagram({shape, compact = false, known = 'base-height'}: {
  shape: string; compact?: boolean; known?: string;
}) {
  const variant = shape === 'cap-inverse' ? `${shape}-${known === 'sphere-base' ? 'sphere-base' : 'base-height'}` : shape;
  return <ContentIllustration id={`solid-${variant}${compact ? '-compact' : ''}`} compact={compact} className={styles.diagram}/>;
}
