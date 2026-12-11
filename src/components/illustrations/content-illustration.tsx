import Image from 'next/image';
import illustrations from '@/data/illustrations.json';

type Illustration = {src: string; width: number; height: number; alt: string};
const assets = illustrations as Record<string, Illustration>;

export function ContentIllustration({id, alt, compact = false, className, sizes}: {
  id: string; alt?: string; compact?: boolean; className?: string; sizes?: string;
}) {
  const asset = assets[id];
  if (!asset) return null;
  return <Image src={asset.src} overrideSrc={asset.src} width={asset.width} height={asset.height}
    alt={compact ? '' : alt ?? asset.alt}
    aria-hidden={compact || undefined} data-compact={compact || undefined}
    className={className} sizes={compact ? undefined : sizes} loading="lazy"/>;
}
