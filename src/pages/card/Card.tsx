interface cardProps{
    titulo: string;
    texto: string;
    op?: number; //preenchimento opcional
}

export default function card(props: cardProps) {
  return (
    <>
      <h1>Card</h1>
      <h2>{props.titulo}</h2>
      <p>{props.texto}</p>
    </>
  )
}
