"use client";
import dynamic from 'next/dynamic';
import {usePreferences} from '@/components/layout/preferences-provider';
import {HeaderPopover} from "./header-popover";
import {ChevronDown,Globe} from "lucide-react";
import styles from "./header.module.css";

const RegionPreferences = dynamic(() => import('./region-preferences'));

export function HeaderPreferences(){
  const {currency}=usePreferences();
  return <HeaderPopover label="Country and currency" description={`Currency: ${currency}`}
    triggerClassName={`${styles.utilityTrigger} ${styles.preferencesTrigger}`} dialogLabel="Country and currency"
    dialogClassName={styles.preferencesDialog} popoverClassName={styles.preferencesPopover}
    trigger={<><Globe size={18} aria-hidden="true"/><span className={styles.currencyCode}>{currency}</span><ChevronDown className={styles.preferencesChevron} size={12} aria-hidden="true"/></>}>
    <RegionPreferences/>
  </HeaderPopover>;
}
