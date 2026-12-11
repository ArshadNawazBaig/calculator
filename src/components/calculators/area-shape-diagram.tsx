import {ContentIllustration} from '@/components/illustrations/content-illustration';
import styles from './area-shapes.module.css';

/** Crawlable raster artwork shared by selectors, measurement guides and formula tables. */
export function AreaShapeDiagram({shape, compact = false}: {shape: string; compact?: boolean}) {
  return <ContentIllustration id={`area-${shape}${compact ? '-compact' : ''}`} compact={compact} className={styles.diagram}/>;
}
