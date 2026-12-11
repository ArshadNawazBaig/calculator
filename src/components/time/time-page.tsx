import {TimeExample} from './time-examples';
import {ClockComparison} from './clock-comparison';
import {SelectedClockComparison} from './selected-clock-comparison';
import {notFound} from 'next/navigation';
import {connection} from 'next/server';
import {ArrowUpRight} from 'lucide-react';
import Link from '@/components/document-link';
import {PageHero} from '@/components/content/page-hero';
import {Breadcrumbs} from '@/components/content/breadcrumbs';
import {JsonLd} from '@/components/content/json-ld';
import {timeTools, timeRoute, zones, clockZoneVersion} from '@/lib/time/catalog';
import {timeGuides} from '@/lib/time/content';
import {createClockSnapshot} from '@/lib/time/snapshot';
import {breadcrumbData} from '@/lib/structured-data';
import {site} from '@/lib/site';
import {WorldClock} from './world-clock';
import {ZoneDirectory} from './zone-directory';
import {TimerTool} from './timer-tool';
import styles from './time.module.css';
import tabStyles from '@/components/ui/segmented-tabs.module.css';

const countryCodes = [...new Set(zones.map(zone => zone.country).filter(code => code))];
const regionNames = new Intl.DisplayNames(['en'], {type: 'region'});
const countries = Object.fromEntries(countryCodes.map(code => [code, regionNames.of(code) || code]));

async function requestClockSnapshot(zoneId: string) {
  // Generate fresh data for this request instead of freezing a clock at build time.
  await connection();
  return createClockSnapshot(Date.now(), zoneId, 'en');
}

export async function TimePage({path = '/time'}: {path?: string}) {
  const route = timeRoute(path);
  if (!route) notFound();
  const zone = 'zone' in route ? route.zone : undefined;
  const place = zone?.place || '';
  const title = route.title.replace('{place}', place), description = route.description.replace('{place}', place);
  const mode = path === '/time/timer' ? 'timer' : path === '/time/stopwatch' ? 'stopwatch' : path === '/time/time-zones' ? 'directory' : 'clock';
  const initialSnapshot = mode === 'clock' ? await requestClockSnapshot(zone?.id || 'UTC') : null;
  const guide = timeGuides[mode];
  const breadcrumbs = path === '/time' ? [{label: 'Time & clocks'}] : [{label: 'Time & clocks', href: '/time'}, {label: title}];
  const navigation = <nav className={`${tabStyles.tabs} ${styles.toolNav}`} aria-label="Time tools">{timeTools.map(tool => <Link className={tabStyles.item} key={tool.slug} href={tool.href} aria-current={(tool.href === path || tool.href === '/time' && zone) ? 'page' : undefined}>{tool.title}</Link>)}</nav>;
  const comparison = initialSnapshot && <ClockComparison zoneId={initialSnapshot.zoneId} at={initialSnapshot.at}/>;
  const content = <div className={`container tool-page${mode === 'clock' ? '' : ' page-content'}`}>
      {(mode === 'timer' || mode === 'stopwatch') && <TimerTool stopwatch={mode === 'stopwatch'}/>}
      {(mode === 'clock' || mode === 'directory') && <ZoneDirectory countries={countries} compact={mode === 'clock'}/>}
      <div className={styles.guideLayout}>
        <article className={styles.article} aria-label={`Guide to ${title}`}>
          {!zone&&<section className={styles.answer}><h2>{guide.question}</h2><p>{guide.answer}</p></section>}
          {zone && <section><h2>{`About the ${zone.place} clock`}</h2><p>{`This page displays the current local time for ${zone.id}. Its representative location is ${zone.place}. The clock’s date, UTC offset, and calendar information all use this selected zone.`}</p>{zone.country && <p>{`Country or territory: ${countries[zone.country]}. Search the directory for other regional clocks and save the places you want to compare.`}</p>}{zone.aliases.length > 0 && <p>{`Alternate time-zone names: ${zone.aliases.join(', ')}.`}</p>}</section>}
          {mode !== 'clock' && <TimeExample mode={mode}/>}
          {initialSnapshot && !zone ? <SelectedClockComparison at={initialSnapshot.at}>{comparison}</SelectedClockComparison> : comparison}
          {(zone ? [] : guide.sections).map(section => <section key={section.title}><h2>{section.title}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</section>)}
          <p className={styles.note}>{`Time-zone directory: IANA ${clockZoneVersion}. Clock rules use your runtime with verified IANA 2026f corrections for seven recently changed regions during 2026–2035; other dates use runtime rules. Future political changes can alter these projections.`}{' '}<a href="https://www.iana.org/time-zones">IANA Time Zone Database</a></p>
        </article>
        <aside className={styles.related} aria-label="Related time tools"><span className="eyebrow">A LITTLE MORE CLARITY</span><h2>Make time work for you.</h2><p>Plan a call, check a date, or focus on what comes next.</p>{[...timeTools, {href: '/time-zone-calculator', title: 'Time Zone Calculator'}, {href: '/date-calculator', title: 'Date Calculator'}, {href: '/time-calculator', title: 'Time Calculator'}].filter(tool => tool.href !== path).map(tool => <Link href={tool.href} key={tool.href}>{tool.title}<ArrowUpRight size={16} aria-hidden="true"/></Link>)}</aside>
      </div>
    </div>;
  return <>
    {mode === 'clock' ? <WorldClock initialZone={zone} initialSnapshot={initialSnapshot} countries={countries}
      breadcrumbs={<Breadcrumbs items={breadcrumbs} tone="inverse"/>}
      introduction={<div className={styles.clockIntro}><h1 id="page-title">{title}</h1><p>{description}</p></div>}
      navigation={navigation}>{content}</WorldClock>
      : <><PageHero eyebrow="TIME &amp; CLOCKS · FREE ONLINE TOOLS" title={title} description={description} breadcrumbs={breadcrumbs}>{navigation}</PageHero>{content}</>}
    <JsonLd data={{'@context': 'https://schema.org', '@type': mode === 'directory' ? 'CollectionPage' : 'WebApplication', name: title, description, url: site.url + path, inLanguage: 'en', ...(mode !== 'directory' ? {applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', isAccessibleForFree: true, offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}} : {})}}/>
    <JsonLd data={breadcrumbData([{name: 'Home', path: '/'}, {name: 'Time & clocks', path: '/time'}, ...(path === '/time' ? [] : [{name: title, path}])])}/>
  </>;
}
