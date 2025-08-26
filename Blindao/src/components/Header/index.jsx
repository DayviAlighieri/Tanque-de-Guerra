import React from "react";
import style from "../Header/header.module.css";
import logo from "../../assets/logo.png";
import fundo from "../../assets/fundo.jpg"

const Header = () => {
  return (
    <header 
      className={style.header} 
      style={{ backgroundImage: `url(${fundo})` }}
    >
      {/* Seu conteúdo do header aqui */}
      <div className={style.logo}>
        <img
          className={style.logo}
          src={logo}
          alt="logotipo com um tanque de guerra centralizado e com nome abaixo 'Blindao Enterprise'"
          
        />
        
      </div>
    </header>
  );
};

export default Header;


