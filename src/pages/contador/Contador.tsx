import { useState } from "react";

function Contador() {
  const [valor, setValor] = useState(0);

  function handleClick() {
    setValor(valor + 1);
  }

  function handleClickRoot() {
    setValor(valor * valor);
  }

  return (
    <>
      <div>Componente Contador</div>
      <p>o valor inicial é {valor}</p>
      <button onClick={handleClick}>Adicionar 1</button>
      <button onClick={handleClickRoot}>Potencializar ao quadrado</button>
    </>
  );
}

export default Contador;
