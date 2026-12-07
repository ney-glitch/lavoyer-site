"use client";
import { useEffect, useState } from "react";
import { AbrirGaveta } from "@/components/AbrirGaveta";

// Barra fixa do celular: aparece quando a capa sai da tela e abre a gaveta de unidades.
export function BarraMobile({ alvo, children }: { alvo: string; children: React.ReactNode }) {
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const el = document.getElementById(alvo);
    if (!el) return;
    const o = new IntersectionObserver(([e]) => setVisivel(!e.isIntersecting), { threshold: 0.05 });
    o.observe(el);
    return () => o.disconnect();
  }, [alvo]);
  return (
    <div className="barra-mobile-wrap" data-visivel={visivel}>
      <AbrirGaveta className="barra-mobile">{children}</AbrirGaveta>
    </div>
  );
}
