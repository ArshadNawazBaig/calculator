import type {InfoPage} from '@/data/information';
import styles from './about-team.module.css';

type AboutTeamProps = {
  team: NonNullable<InfoPage['team']>;
  t: (text: string) => string;
};

export function AboutTeam({team, t}: AboutTeamProps) {
  return (
    <section id="team" aria-labelledby="team-heading" className={styles.team}>
      <h2 id="team-heading">{t(team.title)}</h2>
      <p className={styles.introduction}>{t(team.description)}</p>
      <ul className={styles.profiles} role="list">
        {team.members.map(member => (
          <li key={member.id} id={member.id}>
            <h3>{t(member.heading)}</h3>
            <p className={styles.position}>{t(member.title)}</p>
            <p className={styles.bio}>{t(member.description)}</p>
            <a href={member.href}>
              {t('KIU faculty profile')}<span className="sr-only"> ({t(member.heading)})</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
