import styles from "./About.module.css";

export default function About() {
  return (
    <section id="sobre" className={styles.about}>
      <h2 className={styles.title}>
        Sobre <span className={styles.highlight}>Nós</span>
      </h2>
      <p className={styles.text}>
        Na Bellezza Estética, nossa missão é realçar a beleza natural de cada
        pessoa com tratamentos exclusivos e atendimento humanizado. Nossa equipe
        é formada por profissionais especializados que unem técnica e cuidado
        para oferecer experiências transformadoras.
      </p>
    </section>
  );
}
