import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#09090b] px-6 text-center text-zinc-100">
      <p className="font-mono text-xs text-zinc-400">404</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50">
        Página não encontrada
      </h1>
      <p className="mt-2 max-w-md text-sm text-zinc-400">
        O endereço solicitado não existe ou foi removido.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-md bg-zinc-50 px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-zinc-200"
        >
          Voltar ao portfólio (PT)
        </Link>
        <Link
          href="/en"
          className="rounded-md border border-zinc-700 bg-[#111114] px-4 py-2 text-xs font-medium text-zinc-200 hover:border-zinc-500"
        >
          Portfolio (EN)
        </Link>
      </div>
    </div>
  );
}
