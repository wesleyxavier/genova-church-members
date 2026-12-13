import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex flex-col items-start gap-4 py-8">
      <h1 className="font-heading text-2xl text-ink">Página não encontrada</h1>
      <p className="text-sm text-muted">Não encontramos a página solicitada em Membros.</p>
      <Link
        href="/"
        className="inline-flex items-center justify-center rounded-card bg-green px-4 py-2 text-sm font-semibold text-on-green transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      >
        Voltar para o início
      </Link>
    </section>
  );
}
