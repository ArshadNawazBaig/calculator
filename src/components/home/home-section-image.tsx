import Image from 'next/image';
import {homeSectionImages} from '@/data/home-section-images';
import styles from './home.module.css';

type HomeSectionImageProps = {
  image: keyof typeof homeSectionImages;

  className?: string;
  sizes?: string;
};

export function HomeSectionImage({image, className, sizes = '(max-width: 960px) calc(100vw - 36px), (max-width: 1344px) 44vw, 560px'}: HomeSectionImageProps) {
  const asset = homeSectionImages[image];

  return <Image className={`${styles.sectionImage}${className ? ` ${className}` : ''}`} src={asset.src} alt={asset.alt} width={asset.width} height={asset.height} sizes={sizes} loading="lazy"/>;
}
