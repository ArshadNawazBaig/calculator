import Image from 'next/image';
import buildHop from '@/assets/publishers/buildhop.svg';
import curlShip from '@/assets/publishers/curlship.webp';
import launch from '@/assets/publishers/launch.webp';
import linkCentre from '@/assets/publishers/linkcentre.webp';
import noonLaunch from '@/assets/publishers/noonlaunch.webp';
import showMySites from '@/assets/publishers/showmysites.webp';
import tinyShelf from '@/assets/publishers/tinyshelf.svg';
import {translator, type Dictionary} from '@/lib/i18n/config';
import styles from './publisher-listings.module.css';

const listings = [
  {name: 'BuildHop', logo: buildHop, href: 'https://buildhop.io/discover/finflo-calculators'},
  {name: 'CurlShip', logo: curlShip, href: 'https://curlship.com/l/12372'},
  {name: 'Launch', logo: launch, href: 'https://trylaunch.ai/launch/finflo-ip-subnet-calculator', darkBackground: true},
  {name: 'LinkCentre', logo: linkCentre, href: 'https://www.linkcentre.com/review/1754256/finflo-org'},
  {name: 'NoonLaunch', logo: noonLaunch, href: 'https://noonlaunch.com/product/finflo-invoice-generator'},
  {name: 'ShowMySites', logo: showMySites, href: 'https://www.showmysites.com/finflo/finflo-calculators/'},
  {name: 'TinyShelf', logo: tinyShelf, href: 'https://www.tinyshelf.co/tools/finflo-invoice-generator'},
];

export function PublisherListings({messages = {}}: {messages?: Dictionary}) {
  const t = translator(messages);
  return (
    <section className={styles.section} data-theme-surface="dark" aria-labelledby="publisher-listings-title">
      <h2 className={styles.heading} id="publisher-listings-title">{t('Finflo is listed on')}</h2>
      <ul className={styles.list} role="list">
        {listings.map(({name, logo, href, darkBackground}) => (
          <li key={name}>
            <a className={styles.link} data-dark-logo-background={darkBackground || undefined} href={href}>
              <span className={styles.logoFrame}>
                <Image className={styles.logo} src={logo} alt={name} fill unoptimized />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
