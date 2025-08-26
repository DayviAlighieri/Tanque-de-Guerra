import React from "react";
import style from "../../pages/Cadastro/cadastro.module.css"
import logo from "../../assets/logo.png"
export default function Cadastro(){
return(
    <>
    <header>
         <div className={style.container}>
          <img
            className={style.logo}
            src={logo}
            alt="logotipo com um tanque de guerra centralizado e com nome abaixo 'Blindao Enterprise'"/>
         
        </div>
        </header>
        
<main>
        <div className={style.cardRegister}>
          <form>
            <label htmlFor="name">
              <i className="bi bi-envelope"></i>Nome:
            </label>
            <input type="email" name="nome" id="nome" />
            <label htmlFor="nome">
              <i className="bi bi-envelope"></i>E-mail:
            </label>
            <input type="email" name="email" id="email" />
            <label htmlFor="password">
              <i className="bi bi-shield-lock"></i>Senha:
            </label>
            <input type="password" name="password" id="password" />
            <label htmlFor="confirmPassword">
              <i className="bi bi-shield-lock"></i>Confirmar senha:
            </label>
            <input type="password" name="confirmPassword" id="confirmPassword" />
            <button type="submit" className={style.registerButton}>
              Cadastrar
            </button>
          </form>
          <div className={style.resetPassword}>
          </div>
        </div>
      </main>
    </>
)




} 