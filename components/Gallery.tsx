import styles from "./Gallery.module.css";

export default function Gallery() {
  return (
    <section id="galeria" className={styles.gallery}>
      <h2 className={styles.title}>
        Nossa <span className={styles.highlight}>Galeria</span>
      </h2>
      <div className={styles.grid}>
        <img
          src="/gallery/trat1.png"
          alt="Tratamento facial"
          className={styles.image}
        />
        <img
          src="/gallery/kitcuidado.png"
          alt="Massagem relaxante"
          className={styles.image}
        />
        <img
          src="/gallery/trat2.png"
          alt="Estética corporal"
          className={styles.image}
        />
        <img
          src="/gallery/harmonização.png"
          alt="Ambiente da clínica"
          className={styles.image}
        />
      </div>
    </section>
  );
}
