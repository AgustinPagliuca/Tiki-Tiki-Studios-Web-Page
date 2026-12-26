import type { Dictionary } from "@/i18n/dictionaries";
import { LinkedinLogoIcon, InstagramLogoIcon } from "@phosphor-icons/react/ssr";
import { ArtStationLogoIcon, CaraLogoIcon } from "@/components/ui/BrandIcons";
import styles from "./Team.module.css";

// Redes soportadas, en orden de aparición. Cada miembro muestra solo las que tiene.
const SOCIAL_NETWORKS = [
  { key: "linkedin", label: "LinkedIn", Icon: LinkedinLogoIcon },
  { key: "artstation", label: "ArtStation", Icon: ArtStationLogoIcon },
  { key: "instagram", label: "Instagram", Icon: InstagramLogoIcon },
  { key: "cara", label: "Cara", Icon: CaraLogoIcon },
] as const;

export function Team({
  title,
  team,
}: {
  title: string;
  team: Dictionary["about"]["team"];
}) {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>{title}</h2>
      <div className={styles.row}>
        {team.members.map((member) => (
          <div className={styles.member} key={member.name}>
            <img src={member.avatar} alt="" className={styles.avatar} />
            <div>
              <p className={styles.name}>{member.name}</p>
              <p className={styles.role}>{member.role}</p>
            </div>
            <div className={styles.social}>
              {SOCIAL_NETWORKS.map(({ key, label, Icon }) => {
                const href = member.social[key];
                return href ? (
                  <a key={key} href={href} aria-label={label} target="_blank" rel="noreferrer">
                    <Icon />
                  </a>
                ) : null;
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
