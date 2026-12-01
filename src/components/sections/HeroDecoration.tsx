/**
 * Fundo do painel do topo: manchas suaves e trama de pontos.
 * A mancha verde-clara (mais clara que o fundo) fica atrás do texto, o que só melhora
 * o contraste; a bronze (mais escura) e a trama ficam do lado da foto.
 */
export default function HeroDecoration() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute -top-40 -left-32 h-[30rem] w-[30rem] rounded-full bg-sage opacity-80 blur-3xl" />
      <div className="absolute -right-28 -bottom-44 h-[28rem] w-[28rem] rounded-full bg-bronze-light opacity-70 blur-3xl" />
      <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(rgb(13_63_48/0.08)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_left,black,transparent)] md:block" />
    </div>
  );
}
