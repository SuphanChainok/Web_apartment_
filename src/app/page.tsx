import styles from "./page.module.css";

const cards = [
  {
    title: "การประชุมหน่วยงาน",
    description: "ร่วมทำงานกับชุมชนและเครือข่ายพื้นที่อย่างสม่ำเสมอ",
  },
  {
    title: "แผนปฏิบัติการ",
    description: "จัดทำกรอบเวลาพัฒนาและประเมินผลตัวชี้วัด",
  },
  {
    title: "การปลูกพืช",
    description: "สนับสนุนเศรษฐกิจฐานรากผ่านเกษตรอินทรีย์",
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <div className={styles.siteHeader}>
          <div className={styles.brand}>
            <div className={styles.seal}>PBRU</div>
            <div className={styles.brandText}>
              <p>การพัฒนาที่ยั่งยืน</p>
              <strong>มหาวิทยาลัยราชภัฏเพชรบุรี · SDGs · SCD Rankings</strong>
            </div>
          </div>

          <nav className={styles.nav}>
            <a href="#">หน้าแรก</a>
            <a href="#">SDGs PBRU</a>
            <div className={styles.navItem}>
              <a href="#" className={styles.navLink}>SCD PBRU</a>
              <div className={styles.dropdown}>
                <a href="#">เกี่ยวกับ SCD PBRU</a>
                <a href="#">ตัวชี้วัด : SCD PBRU</a>
              </div>
            </div>
            <a href="#">คณะทำงาน</a>
            <a className={styles.ctaButton} href="#">ปฏิทินการดำเนินงาน</a>
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroMeta}>จำนวนผู้ชม : 970</div>
          <h1>Sustainable Community Development (SCD)</h1>
          <p className={styles.subtitle}>
            Phetchaburi Rajabhat University and Sustainable Community Development
          </p>
          <div className={styles.heroDivider} />
          <p className={styles.tagline}>มหาวิทยาลัยพัฒนาชุมชนท้องถิ่นยั่งยืน</p>
        </section>

        <section className={styles.cards}>
          {cards.map((card) => (
            <article key={card.title} className={styles.card}>
              <div className={styles.cardImage} />
              <div className={styles.cardContent}>
                <h2>{card.title}</h2>
                <p>{card.description}</p>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
