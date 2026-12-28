export function Etiquetas({ itens, rotulo }: { itens: string[]; rotulo: string }) {
  return (
    <ul className="etiquetas" aria-label={rotulo}>
      {itens.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
