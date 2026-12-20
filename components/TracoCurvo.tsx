/**
 * Traço verde curvo que fica entre o título e o texto das seções, no lugar do
 * tracinho reto (h-1 w-24 bg-neongreen). O SVG estica para a largura e a altura
 * do elemento (preserveAspectRatio="none") e o traço mantém a espessura em
 * pixels da tela (vector-effect), então dá para mudar o tamanho só pelas
 * classes: w-56 h-6 por padrão (o dobro da primeira versão, que era w-28 h-3). Quem usa decide o alinhamento (mx-auto para
 * centralizar) e o espaço embaixo.
 */
export default function TracoCurvo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 20"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block h-6 w-56 overflow-visible ${className}`}
    >
      <path
        d="M3 14 C 70 4, 160 2, 297 10"
        className="fill-none stroke-neongreen [stroke-linecap:round] [stroke-width:5px] [vector-effect:non-scaling-stroke]"
      />
    </svg>
  );
}
