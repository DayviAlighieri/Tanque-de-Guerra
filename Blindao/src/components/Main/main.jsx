import React from "react";
import styles from "./main.module.css";
import produtos from "../../components/data/produto";
import ProdutoCard from "../../components/ProdutoCard/produtoCard";

function Main() {
  return (
    <>
      <main className={styles.main}>
        {produtos.map((produto) => (
          <ProdutoCard
            key={produto.id}
            img={produto.img}
            name={produto.name}
            price={produto.price}
            description={produto.description}
          />
        ))}
      </main>
    </>
  );
}

export default Main;
