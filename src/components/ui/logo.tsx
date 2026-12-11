import Link from '@/components/document-link';
import Image from 'next/image';
import styles from './logo.module.css';

const logoSizes = '(max-width: 360px) 80px, (max-width: 1000px) 116px, 128px';

export function Logo({loading = 'lazy'}: {loading?: 'lazy' | 'eager'}) {
  return (
    <Link
      href="/"
      aria-label="Finflo home"
      className={`logo cursor-pointer ${styles.logo}`}
    >
      <picture>
        <source media="print" srcSet="/finflo-logo-light.webp"/>
        <Image
          className={styles.image}
          src="/finflo-logo-dark.webp"
          width={576}
          height={175}
          alt="Finflo"
          sizes={logoSizes}
          loading={loading}
        />
      </picture>
    </Link>
  );
}
