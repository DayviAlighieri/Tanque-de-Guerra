import React from "react";
import styles from "./produtoCard.module.css";

function ProdutoCard({img, name, price, description,}){
        return(
            <>
                <div className={styles.card}>
                    <img src={img} alt={name} />
                    <h4>{name}</h4>
                    <p>{description}</p>
                    <h3>{price}</h3>
                </div>
            </>
        )
}
export default ProdutoCard;