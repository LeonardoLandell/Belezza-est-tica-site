import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.links}>
        <a href="#servicos" className={styles.link}>
          Serviços
        </a>
        <a href="#sobre" className={styles.link}>
          Sobre
        </a>
        <a href="#contato" className={styles.link}>
          Contato
        </a>
      </div>
      <p className={styles.copy}>
        © 2026 Bellezza Estética — Todos os direitos reservados
      </p>
    </footer>
  );
}
