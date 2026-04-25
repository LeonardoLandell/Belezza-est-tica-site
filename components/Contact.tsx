import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section id="contato" className={styles.contact}>
      <h2 className={styles.title}>Entre em Contato</h2>
      <form className={styles.form}>
        <input type="text" placeholder="Seu nome" className={styles.input} />
        <input type="email" placeholder="Seu e-mail" className={styles.input} />
        <textarea
          placeholder="Sua mensagem"
          className={styles.textarea}
        ></textarea>
        <button type="submit" className={styles.button}>
          Enviar
        </button>
      </form>
    </section>
  );
}
