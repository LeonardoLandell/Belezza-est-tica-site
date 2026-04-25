import styles from "./Services.module.css";

export default function Services() {
  return (
    <section id="servicos" className={styles.services}>
      <h2 className={styles.title}>
        Nossos <span className={styles.highlight}>Serviços</span>
      </h2>
      <p className={styles.description}>
        Descubra os tratamentos faciais, corporais e massagens relaxantes que
        transformam sua beleza e bem-estar.
      </p>

      <div className={styles.cards}>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Tratamentos Faciais</h3>
          <p className={styles.cardText}>
            Limpeza de pele, hidratação profunda e protocolos exclusivos para
            revitalizar sua pele.
          </p>
        </div>

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Estética Corporal</h3>
          <p className={styles.cardText}>
            Procedimentos para modelagem corporal, redução de medidas e melhora
            da firmeza da pele.
          </p>
        </div>

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Massagens Relaxantes</h3>
          <p className={styles.cardText}>
            Técnicas que aliviam tensões, promovem bem-estar e equilíbrio
            energético.
          </p>
        </div>
      </div>
    </section>
  );
}
