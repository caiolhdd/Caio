/** Todo projeto responde às mesmas duas perguntas. */
export function Resumo({ de, className = "" }: { de: { utilidade: string; fiz: string }; className?: string }) {
  return (
    <dl className={`grid gap-x-8 gap-y-4 leading-snug sm:grid-cols-2 ${className}`}>
      <div>
        <dt className="font-black">Para que serve</dt>
        <dd className="mt-1">{de.utilidade}</dd>
      </div>
      <div>
        <dt className="font-black">O que eu fiz</dt>
        <dd className="mt-1">{de.fiz}</dd>
      </div>
    </dl>
  );
}
