import Image from "next/image";
import styles from "./usage-based-billing.module.css";

const ROLES = [
  {
    title: "View usage and aggregates",
    subtitle: "Finance, billing operations",
    pillClass: styles.pillGreen,
  },
  {
    title: "Edit pricing rules",
    subtitle: "Pricing owner",
    pillClass: styles.pillBlue,
  },
  {
    title: "Approve rerating or overrides",
    subtitle: "Finance lead · not the editor",
    pillClass: styles.pillPurple,
  },
  {
    title: "Access event payloads",
    subtitle: "Restricted by role",
    pillClass: styles.pillAmber,
  },
];

export default function ControlsPermissions() {
  return (
    <section className={styles.sectionWrap}>
      <div className={styles.container}>
        <div className={styles.controlsGrid}>
          <div>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowBar} aria-hidden="true" />
              <span>Controls, audit &amp; permissions</span>
            </div>
            <h2 className={styles.sectionTitle}>
              Pricing changes and overrides{" "}
              <span className={styles.accentBlue}>
                need a second pair of eyes.
              </span>
            </h2>
            <p className={styles.controlsLead}>
              Sensitive actions are separated by role. History of changes is
              part of the <br className={styles.deskBr} />
              design; its exact guarantees are confirmed with Security.
            </p>

            <div className={styles.roleList}>
              {ROLES.map((role) => (
                <div key={role.title} className={styles.roleRow}>
                  <div>
                    <div className={styles.roleTitle}>{role.title}</div>
                    <div className={styles.roleSub}>{role.subtitle}</div>
                  </div>
                  <span className={`${styles.pill} ${role.pillClass}`}>
                    <span className={styles.pillDot} aria-hidden="true" />
                    Role-based
                  </span>
                </div>
              ))}
            </div>

            <p className={`${styles.footnoteRow} ${styles.footnoteRowLight}`}>
              <Image
                src="/images/usage-based-billing/icon-controls-note.svg"
                alt=""
                width={17}
                height={17}
                className={styles.footnoteIcon}
                style={{ marginTop: 2 }}
                aria-hidden="true"
              />
              <span>
                Roles are proposed until Roles &amp; permissions is approved.
                Audit details are covered on Reporting{" "}
                <br className={styles.deskBr} />
                &amp; audit (pending approval).
              </span>
            </p>
          </div>

          <div
            className={styles.controlsVisualWrap}
            aria-label="Pricing approvals workflow illustration"
          >
            <div className={styles.controlsOuterFrame}>
              <div className={styles.controlsCanvas}>
                <div className={styles.controlsCanvasLabel}>
                  <span className={styles.controlsCanvasBar} aria-hidden="true" />
                  <span>Controls, audit &amp; permissions</span>
                </div>

                <div className={styles.approvalCard}>
                  <div className={styles.approvalHeader}>
                    <div>
                      <div className={styles.approvalTitle}>
                        Pricing approvals
                      </div>
                      <p className={styles.approvalSub}>
                        Separate editing from approval on sensitive changes.
                      </p>
                    </div>
                    <span className={styles.approvalBadge}>
                      <span
                        className={styles.approvalBadgeDot}
                        aria-hidden="true"
                      />
                      Role-based
                    </span>
                  </div>

                  <div className={styles.approvalSteps}>
                    <div className={styles.approvalStepBlue}>
                      <div className={styles.stepHead}>
                        <span className={styles.stepNumBlue}>01</span>
                        <span className={styles.stepLabelBlue}>EDIT</span>
                      </div>
                      <div className={styles.stepHeading}>
                        Edit pricing rules
                      </div>
                      <div className={styles.stepFooter}>Pricing owner</div>
                    </div>

                    <div className={styles.approvalStepPurple}>
                      <div className={styles.stepHead}>
                        <span className={styles.stepNumPurple}>02</span>
                        <span className={styles.stepLabelPurple}>APPROVE</span>
                      </div>
                      <div className={styles.stepHeading}>
                        Approve rerating
                        <br />
                        or overrides
                      </div>
                      <div className={styles.stepFooter}>
                        Finance lead · not the editor
                      </div>
                    </div>
                  </div>

                  <div className={styles.historyBar}>
                    <div className={styles.historyIcon} aria-hidden="true">
                      <span className={styles.historyLine}>
                        <span className={styles.historyBullet} />
                        <span className={styles.historyBarSeg} />
                      </span>
                      <span className={styles.historyLine}>
                        <span className={styles.historyBullet} />
                        <span className={styles.historyBarSeg} />
                      </span>
                      <span className={styles.historyLine}>
                        <span className={styles.historyBullet} />
                        <span className={styles.historyBarSegShort} />
                      </span>
                    </div>
                    <div>
                      <div className={styles.historyTitle}>Change history</div>
                      <div className={styles.historySub}>
                        Audit details pending approval
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.floatingApproverCard}>
              <div className={styles.floatingApproverIcon}>
                <Image
                  src="/images/usage-based-billing/icon-controls-shield.svg"
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                />
              </div>
              <div>
                <div className={styles.floatingApproverTitle}>
                  Approver ≠ editor
                </div>
                <div className={styles.floatingApproverSub}>
                  where configured
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
