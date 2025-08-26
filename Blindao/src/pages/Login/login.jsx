import React from "react";
import style from "./login.module.css";
import logo from "../../assets/logo.png";

export default function Login() {
  return (
    <>
      <header>
        <div className={style.container}>
          <img
            className={style.logo}
            src={logo}
            alt="logotipo com um tanque de guerra centralizado e com nome abaixo 'Blindao Enterprise'"
          />
        </div>
      </header>
      <main>
        <div className={style.cardRegister}>
          <form>
            <label htmlFor="email">
              <i className="bi bi-envelope"></i>E-mail:
            </label>
            <input type="email" name="email" id="email" />
            <label htmlFor="password">
              <i className="bi bi-shield-lock"></i>Senha:
            </label>
            <input type="password" name="password" id="password" />
            <button type="submit" className={style.registerButton}>
              Entrar
            </button>
          </form>
          <div className={style.resetPassword}></div>
        </div>
      </main>
      <footer></footer>
    </>
  );
}
