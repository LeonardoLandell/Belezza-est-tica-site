import styles from "./Testimonial.module.css";

export default function Testimonials() {
  return (
    <section id="depoimentos" className={styles.testimonials}>
      <h2 className={styles.title}>
        O que dizem nossos <span className={styles.highlight}>clientes</span>
      </h2>
      <div className={styles.grid}>
        <div className={styles.card}>
          <img
            src="/gallery/clinteM1.jpg"
            alt="Cliente satisfeita"
            className={styles.photo}
          />
          <p className={styles.quote}>
            "A experiência foi incrível! Minha pele ficou renovada e me senti
            muito bem cuidada."
          </p>
          <p className={styles.author}>— Maria S.</p>
        </div>

        <div className={styles.card}>
          <img
            src="/gallery/clienteH.jpg"
            alt="Cliente feliz"
            className={styles.photo}
          />
          <p className={styles.quote}>
            "Ambiente acolhedor e profissionais excelentes. Recomendo a todos!"
          </p>
          <p className={styles.author}>— João P.</p>
        </div>

        <div className={styles.card}>
          <img
            src="/gallery/clienteM2.jpg"
            alt="Cliente relaxada"
            className={styles.photo}
          />
          <p className={styles.quote}>
            "As massagens relaxantes mudaram minha rotina. Saio sempre leve e
            revigorada."
          </p>
          <p className={styles.author}>— Ana L.</p>
        </div>
      </div>
    </section>
  );
}
