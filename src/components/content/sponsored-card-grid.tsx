import type {ReactNode} from 'react';
import {SponsoredBanner} from '@/components/ui/ad-slot';

export function SponsoredCardGrid({className, children, twoBanners = false}: {
  className: string; children: ReactNode[]; twoBanners?: boolean;
}) {
  const first = Math.floor(children.length / (twoBanners ? 3 : 2));
  const second = twoBanners ? Math.ceil(2 * children.length / 3) : children.length;
  return <div className={className}>
    {children.slice(0, first)}
    <SponsoredBanner placement="in-body"/>
    {children.slice(first, second)}
    {twoBanners && <SponsoredBanner placement="mid-content"/>}
    {children.slice(second)}
  </div>;
}
