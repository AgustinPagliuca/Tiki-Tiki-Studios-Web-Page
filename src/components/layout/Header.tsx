import { Logo } from "./Logo";
import { NavLinks, type NavLink } from "./NavLinks";
import { LanguageSwitcher } from "./LanguageSwitcher";
import {
  InstagramLogoIcon,
  XLogoIcon,
  YoutubeLogoIcon,
  DiscordLogoIcon,
  EnvelopeSimpleIcon,
} from "@phosphor-icons/react/ssr";
import { EXTERNAL_LINKS, NAV_ITEMS, STUDIO } from "@/lib/constants";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import styles from "./Header.module.css";

function localizedHref(locale: Locale, segment: string) {
  return segment ? `/${locale}/${segment}` : `/${locale}`;
}

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items: NavLink[] = NAV_ITEMS.map((item) => ({
    href: localizedHref(locale, item.segment),
    label: dict.nav[item.key],
  }));

  return (
    <header className={styles.header}>
      <div className={styles.top}>
        <p className={styles.status}>
          {dict.header.status}{" "}
          <span className={styles.tag}>
            <span>{dict.header.statusTag}</span>
          </span>
        </p>
        <div className={styles.social}>
          <a href={EXTERNAL_LINKS.instagram} aria-label="Instagram" target="_blank" rel="noreferrer">
            <InstagramLogoIcon />
          </a>
          <a href={EXTERNAL_LINKS.x} aria-label="X" target="_blank" rel="noreferrer">
            <XLogoIcon />
          </a>
          <a href={EXTERNAL_LINKS.youtube} aria-label="YouTube" target="_blank" rel="noreferrer">
            <YoutubeLogoIcon />
          </a>
          <a href={EXTERNAL_LINKS.discord} aria-label="Discord" target="_blank" rel="noreferrer">
            <DiscordLogoIcon />
          </a>
          <a href={`mailto:${STUDIO.email}`} className={styles.mail}>
            <EnvelopeSimpleIcon />
            {STUDIO.email}
          </a>
        </div>
      </div>
      <div className={styles.nav}>
        <Logo href={`/${locale}`} />
        <div className={styles.navRight}>
          <NavLinks items={items} />
          <LanguageSwitcher locale={locale} />
        </div>
      </div>
    </header>
  );
}
