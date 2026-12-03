import type {ReactNode} from 'react';
import {SponsoredBanner} from '@/components/ui/ad-slot';

export function SponsoredCardGrid({className, children}: {className: string; children: ReactNode[]}) {
  const middle = Math.floor(children.length / 2);
  return <div className={className}>
    {children.slice(0, middle)}
    <SponsoredBanner placement="in-body"/>
    {children.slice(middle)}
  </div>;
}
