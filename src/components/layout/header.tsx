"use client";
import {usePathname} from "next/navigation";
import Link from "@/components/document-link";
import {Logo} from "@/components/ui/logo";
import {HeaderPreferences} from "./header-preferences";
import {HeaderSearch} from "./header-search";
import {ThemeSelector} from "./theme-selector";
import {MobileNavigation} from "./mobile-navigation";
import styles from "./header.module.css";
import {navigationLinks,secondaryNavigationLinks,isNavigationActive} from './navigation';

export function Header(){
  const pathname=usePathname();

  return <header className={`site-header ${styles.header}`} data-theme-surface="dark">
    <div className={`container ${styles.inner}`}>
      <Logo loading="eager"/>
      <nav aria-label="Main navigation" className={styles.desktopNav}>
        {navigationLinks.map(({label,href,icon: NavIcon})=><Link key={href} href={href} className={href==='/workspace'?styles.workspaceLink:undefined} aria-current={isNavigationActive(pathname,href)?"page":undefined}>{href==='/workspace'&&<NavIcon size={16} aria-hidden="true"/>}{label}</Link>)}
      </nav>
      <div className={styles.actions}>
        <div className={styles.utilities}>
          <HeaderPreferences/>
          <ThemeSelector/>
          <HeaderSearch/>
        </div>
        <MobileNavigation key={pathname} links={navigationLinks} secondaryLinks={secondaryNavigationLinks} pathname={pathname}/>
      </div>
    </div>
  </header>;
}
