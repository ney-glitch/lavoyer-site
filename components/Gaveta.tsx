"use client";
import { useEffect, useRef } from "react";
import { site } from "@/site.config";
import { BotaoWhatsApp } from "@/components/BotaoWhatsApp";
import { IconeWhatsApp } from "@/components/Icones";

// Gaveta "Escolha sua unidade": sobe de baixo no celular e abre no centro no computador.
// Usa o <dialog> nativo (foco, Esc e leitor de tela de graça). Abre por qualquer link #agendar.
export function abrirGaveta() {
  const d = document.getElementById("gaveta") as HTMLDialogElement | null;
  if (d && !d.open) d.showModal();
}

export function Gaveta() {
  const ref = useRef<HTMLDialogElement>(null);
  const { unidades, textos } = site;

  useEffect(() => {
    const porEndereco = () => {
      if (window.location.hash === "#agendar") {
        abrirGaveta();
        history.replaceState(null, "", window.location.pathname);
      }
    };
    porEndereco();
    window.addEventListener("hashchange", porEndereco);
    return () => window.removeEventListener("hashchange", porEndereco);
  }, []);

  return (
    <dialog
      id="gaveta"
      ref={ref}
      className="gaveta"
      aria-labelledby="gaveta-titulo"
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      <div className="gaveta-dentro">
        <div className="gaveta-topo">
          <h2 id="gaveta-titulo">{textos.unidadesTitulo}</h2>
          <button type="button" className="gaveta-fechar" onClick={() => ref.current?.close()} aria-label={textos.fechar}>
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <ul className="gaveta-lista">
          {unidades.map((u) => (
            <li key={u.slug}>
              <div>
                <h3>{u.nome}</h3>
                <p>
                  {u.bairro}, {u.cidade} ({u.uf})
                </p>
              </div>
              <BotaoWhatsApp
                local="gaveta"
                unidade={u.slug}
                numero={u.whatsapp}
                mensagem={site.mensagemUnidade(u.nome)}
                className="botao botao-laranja botao-pequeno"
              >
                <IconeWhatsApp />
                {textos.agendar}
              </BotaoWhatsApp>
            </li>
          ))}
        </ul>
        <a href="#unidades" className="gaveta-ver" onClick={() => ref.current?.close()}>
          {textos.verUnidades}
        </a>
      </div>
    </dialog>
  );
}
