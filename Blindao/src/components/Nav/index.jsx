import React from "react";
import styles from "../Nav/Nav.module.css";

export default function Nav() {
  return (
    <>
      <div className={styles.nav}>
        <button>Motores</button>
        <button>Manteletes</button>
        <button>Munições</button>
        <button>Esteiras</button>
        <input
          type="search"
          name="search"
          id="search"
          placeholder="Digite sua Busca"
        />
        <button>Suspensões</button>
        <button>Cascos</button>
        <button>Misseis</button>
        <button>Pneus</button>
        <div className={styles.profile}>
          <i class="bi bi-person-circle"></i>
        </div>
      </div>

      <hr />
    </>
  );
}
