import Image from "next/image";
import styles from "./usage-based-billing.module.css";

const MODELS = [
  {
    title: "Per-unit",
    description: <>Each unit is charged at one rate.</>,
    chart: "/images/usage-based-billing/model-per-unit.svg",
  },
  {
    title: "Tiered",
    description: (
      <>
        Units in each band are charged at <br className={styles.deskBr} />
        that band’s rate.
      </>
    ),
    chart: "/images/usage-based-billing/model-tiered.svg",
  },
  {
    title: "Volume",
    description: (
      <>
        All units are charged at the rate <br className={styles.deskBr} />
        of the band the total reaches.
      </>
    ),
    chart: "/images/usage-based-billing/model-volume.svg",
  },
  {
    title: "Overage",
    description: (
      <>
        An included allowance, then <br className={styles.deskBr} />
        excess usage is charged.
      </>
    ),
    chart: "/images/usage-based-billing/model-overage.svg",
  },
  {
    title: "Hybrid",
    description: (
      <>
        A fixed recurring fee plus <br className={styles.deskBr} />
        metered usage.
      </>
    ),
    chart: "/images/usage-based-billing/model-hybrid.svg",
  },
];

export default function UsageModels() {
  return (
    <section className={styles.sectionWrap}>
      <div className={styles.container}>
        <div className={styles.sectionHeaderGrid}>
          <div className={styles.sectionHeaderLeft}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowBar} aria-hidden="true" />
              <span>Usage models</span>
            </div>
            <h2 className={styles.sectionTitle}>
              Five common shapes —{" "}
              <span className={styles.accentBlue}>
                no rates
                <br />
                invented.
              </span>
            </h2>
          </div>

          <p className={styles.sectionLead}>
            These are illustrative models only. Supported models and every rate
            are <br className={styles.deskBr} />
            confirmed with Product and Finance.
          </p>
        </div>

        <div className={styles.modelsGrid}>
          {MODELS.map((model) => (
            <article key={model.title} className={styles.modelCard}>
              <div className={styles.modelChartWrap}>
                <Image
                  src={model.chart}
                  alt={`${model.title} pricing shape`}
                  width={216}
                  height={108}
                  className={styles.modelChartImg}
                />
              </div>
              <h3 className={styles.modelTitle}>{model.title}</h3>
              <p className={styles.modelDesc}>{model.description}</p>
            </article>
          ))}
        </div>

        <p className={styles.footnoteRow}>
          <Image
            src="/images/usage-based-billing/icon-info-note.svg"
            alt=""
            width={20}
            height={20}
            className={styles.footnoteIcon}
            aria-hidden="true"
          />
          <span>
            Charts show the shape of each model, not prices. No rate, tier
            boundary or currency is stated.
          </span>
        </p>
      </div>
    </section>
  );
}
