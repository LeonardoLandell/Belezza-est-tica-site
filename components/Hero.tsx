import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          Sua Beleza, <span className={styles.highlight}>Nossa Arte</span>
        </h1>
        <p className={styles.description}>
          Tratamentos exclusivos para realçar sua essência e bem-estar.
        </p>
        <button className={styles.button}>Agende sua avaliação</button>
      </div>
    </section>
  );
}
