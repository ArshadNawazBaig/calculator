import Image from 'next/image';
import volumeCover from '../../../public/illustrations/calculators/volume-calculator.webp';
import {calculatorVisual} from '@/lib/calculator-visual';
import type {Mode} from '@/lib/calculators/types';
import styles from './calculator-visual.module.css';

export function CalculatorVisual({slug, title, modes}: {
  slug: string; title: string; modes?: Mode[];
}) {
  const visual = calculatorVisual(slug, title);
  if (!visual) return null;

  // The volume cover depicts a rectangular prism. Its default input is a sphere.
  const mode = slug === 'volume-calculator' ? modes?.find(item => item.id === 'cuboid') : modes?.[0];
  return <figure className={styles.figure} data-calculator-visual={slug}>
    <Image className={styles.image} src={slug === 'volume-calculator' ? volumeCover : visual.src} overrideSrc={visual.src} width={visual.width} height={visual.height}
      alt={visual.alt} sizes="auto, (max-width: 860px) calc(100vw - 36px), 820px" loading="lazy"/>
    {mode && <figcaption className={styles.caption}>
      <strong>{mode.title}</strong><span dir="auto">{mode.formula}</span>
    </figcaption>}
  </figure>;
}
