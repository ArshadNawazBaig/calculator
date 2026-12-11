import type {InfoPage} from '@/data/information';
import styles from './about-team.module.css';

type AboutTeamProps = {
  team: NonNullable<InfoPage['team']>;
};

export function AboutTeam({team}: AboutTeamProps) {
  return (
    <section id="team" aria-labelledby="team-heading" className={styles.team}>
      <h2 id="team-heading">{team.title}</h2>
      <p className={styles.introduction}>{team.description}</p>
      <ul className={styles.profiles} role="list">
        {team.members.map(member => (
          <li key={member.id} id={member.id}>
            <h3>{member.heading}</h3>
            <p className={styles.position}>{member.title}</p>
            <p className={styles.bio}>{member.description}</p>
            <a href={member.href}>
              KIU faculty profile<span className="sr-only"> ({member.heading})</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
