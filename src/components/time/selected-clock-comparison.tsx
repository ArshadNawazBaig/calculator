'use client';
import {createContext, useContext, type ReactNode} from 'react';
import {supportsZone} from '@/lib/time/engine';
import {ClockComparison} from './clock-comparison';

export const SelectedClockZone = createContext('UTC');

export function SelectedClockComparison({children, at}: {
  children: ReactNode; at: number;
}) {
  const zone = useContext(SelectedClockZone);
  // Keep the server's formatted UTC example for the first render and for visitors without JavaScript.
  if (zone === 'UTC') return children;
  if (!supportsZone(zone)) return null;
  return <ClockComparison key={zone} zoneId={zone} at={at}/>;
}
