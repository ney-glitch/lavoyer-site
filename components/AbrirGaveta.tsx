"use client";
import { abrirGaveta } from "@/components/Gaveta";

// Botão que abre a gaveta de unidades. Mantém o href #agendar para funcionar mesmo antes do JS carregar.
export function AbrirGaveta({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <a
      href="#agendar"
      className={className}
      onClick={(e) => {
        e.preventDefault();
        abrirGaveta();
      }}
    >
      {children}
    </a>
  );
}
