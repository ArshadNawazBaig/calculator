import socialIcons from '@/assets/social-icons.svg';
import {SpriteIcon} from './tool-icon';

const socialAccounts = [
  {name: 'Facebook', href: 'https://www.facebook.com/share/1Hm5NHEAMX/?mibextid=wwXIfr'},
  {name: 'Instagram', href: 'https://www.instagram.com/finflo.official?dmpr=MXgyZmlpMWV6Z2tiaQ%3D%3D&utm_source=qr'},
  {name: 'Pinterest', href: 'https://www.pinterest.com/finfloofficial/_profile/'},
  {name: 'Quora', href: 'https://www.quora.com/profile/Finflo'},
];

type SocialLinksProps = {
  headingId: string;
  contextHeadingId?: string;
  className?: string;
  t: (text: string) => string;
};

export function SocialLinks({headingId, contextHeadingId, className, t}: SocialLinksProps) {
  const labelledBy = contextHeadingId ? `${headingId} ${contextHeadingId}` : headingId;
  return (
    <nav className={className ? `social-links ${className}` : 'social-links'} aria-labelledby={labelledBy}>
      <strong id={headingId}>{t('Follow Finflo')}</strong>
      <ul>
        {socialAccounts.map(({name, href}) => (
          <li key={name}>
            <a href={href} target="_blank" rel="me noopener noreferrer">
              <SpriteIcon sprite={socialIcons} symbol={name.toLowerCase()} size={18}
                viewBox="0 0 16 16" fill="currentColor" stroke="none"/>
              {name}<span className="sr-only"> {t('(opens in a new tab)')}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
