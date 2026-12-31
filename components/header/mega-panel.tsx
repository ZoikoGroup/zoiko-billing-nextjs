import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleHelp } from "lucide-react";

import type { Menu, NavItem } from "./navigation-data";
import styles from "./header.module.css";

export default function MegaPanel({
  id,
  item,
  menu,
}: {
  id: string;
  item: NavItem;
  menu: Menu;
}) {
  const { feature } = menu;

  return (
    <div id={id} className={styles.panel} role="group" aria-label={item.label}>
      <div className={styles.panelHead}>
        <div>
          <div className={styles.panelTitle}>{item.label}</div>
          <div className={styles.panelSummary}>{menu.summary}</div>
        </div>
        <Link
          href={item.href}
          className={styles.overview}
          aria-label={`${item.label} overview`}
        >
          Overview
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>

      <div className={styles.panelBody}>
        {menu.groups.map((group) => {
          const Icon = group.icon;
          return (
            <div key={group.title}>
              <div className={styles.groupHead}>
                <span className={styles.groupIcon}>
                  <Icon size={17} aria-hidden="true" />
                </span>
                {group.title}
              </div>
              <ul className={styles.linkList}>
                {group.links.map((link) => (
                  <li key={link.label}>
                    {link.href ? (
                      <Link href={link.href} className={styles.menuLink}>
                        {link.label}
                        {link.note && (
                          <span className={styles.linkNote}>{link.note}</span>
                        )}
                      </Link>
                    ) : (
                      <span className={`${styles.menuLink} ${styles.gated}`}>
                        {link.label}
                        <span className={styles.gatedNote}>
                          Not yet available
                        </span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}

        <div className={styles.feature}>
          <Image
            src={feature.image}
            alt=""
            width={252}
            height={120}
            loading="eager"
            className={styles.featureImage}
          />
          <div className={styles.featureTitle}>{feature.title}</div>
          <p className={styles.featureText}>{feature.text}</p>
          <Link href={feature.href} className={styles.featureLink}>
            {feature.cta}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className={styles.panelFoot}>
        <CircleHelp size={15} aria-hidden="true" />
        Routes are proposed and shown as “Not yet available” until each page is
        released.
      </div>
    </div>
  );
}
