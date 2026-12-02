"use client";
import { useEffect, useState } from "react";

// Barra fixa do celular: aparece quando o botão do topo sai da tela e some na lista de unidades.
export function BarraMobile({ alvo, destino, children }: { alvo: string; destino: string; children: React.ReactNode }) {
  const [passouTopo, setPassouTopo] = useState(false);
  const [naLista, setNaLista] = useState(false);
  useEffect(() => {
    const topo = document.getElementById(alvo);
    const lista = document.getElementById(destino);
    if (!topo || !lista) return;
    const a = new IntersectionObserver(([e]) => setPassouTopo(!e.isIntersecting && e.boundingClientRect.top < 0));
    const b = new IntersectionObserver(([e]) => setNaLista(e.isIntersecting), { rootMargin: "0px 0px -40% 0px" });
    a.observe(topo);
    b.observe(lista);
    return () => {
      a.disconnect();
      b.disconnect();
    };
  }, [alvo, destino]);
  return (
    <div className="barra-mobile-wrap" data-visivel={passouTopo && !naLista}>
      <a href={`#${destino}`} className="barra-mobile">
        {children}
      </a>
    </div>
  );
}
