"use client";
import { useState } from "react";
import style from "./red.module.css";
import "tailwindcss/tailwind.css";

export default function copiarEnlaceComponent({ cardId }) {
  const [copiado, setCopiado] = useState(false);
  async function copiarEnlace() {
    let text = `https://api.tacticards.com.mx/api/cardInfos/card/preview/${cardId}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiado(true);
      setTimeout(() => {
        setCopiado(false);
      }, 2000);
    } catch (error) {
      console.log("Error al copiar enlace: ", error);
      setCopiado(false);
    }
  }

  return (
    <div className={style.boxflex}>
      <button className={style.styleflex} onClick={copiarEnlace}>
        <img src={`/images/${copiado ? "check" : "enlace"}.png`} className={style.imgRed} alt="Enlace" />
        <p>{copiado ? "Copiado!" : "Copiar Enlace"}</p>
      </button>
    </div>
  );
}
