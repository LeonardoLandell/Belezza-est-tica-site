"use client"; // se estiver usando App Router
import { useEffect, useState } from "react";
import styles from "./NavBar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      {/* Espaço para a logo */}
      <div className={styles.logoArea}>
        <img
          src="/logofic.png"
          alt="Bellezza Estética"
          className={styles.logoImg}
        />
        <span className={styles.logoText}>Bellezza Estética</span>
      </div>

      {/* Links de navegação */}
      <div className={styles.links}>
        <a href="#servicos" className={styles.link}>
          Serviços
        </a>
        <a href="#sobre" className={styles.link}>
          Sobre
        </a>
        <a href="#galeria" className={styles.link}>
          Galeria
        </a>
        <a href="#depoimentos" className={styles.link}>
          Depoimentos
        </a>
        <a href="#contato" className={styles.link}>
          Contato
        </a>
      </div>
    </nav>
  );
}
