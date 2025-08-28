import { useState } from "react";
import Card from "../card/Card";

function Home() {
  const [visivel, setVisivel] = useState(false);

  function tornarVisivel() {
    setVisivel(!visivel);
  }

  const conteudoTexto = visivel ? (
    <p>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio incidunt
      debitis enim quia nisi ipsam, ad consectetur quas officia maiores, ea et
      atque dolor impedit aliquid numquam? Praesentium, eos culpa!
    </p>
  ) : (
    ""
  );

  return (
    <>
      <h1>Componente Home</h1>
      <Card titulo="Bem vindo!" texto="Espero que dê bom" />
      <button onClick={tornarVisivel}>Mostrar/Esconder texto</button>
      <p>{conteudoTexto}</p>
    </>
  );
}

export default Home;
