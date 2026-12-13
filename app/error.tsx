"use client";

import { useEffect } from "react";
import { Button } from "genova-church-ui";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section role="alert" className="flex flex-col items-start gap-4 py-8">
      <h1 className="font-heading text-2xl text-ink">Algo deu errado</h1>
      <p className="text-sm text-muted">Não foi possível carregar esta página.</p>
      <Button onClick={() => retry()}>Tentar novamente</Button>
    </section>
  );
}
