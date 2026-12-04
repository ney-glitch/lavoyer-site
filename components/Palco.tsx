"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { site } from "@/site.config";
import { Logo } from "@/components/Logo";
import { BotaoWhatsApp } from "@/components/BotaoWhatsApp";
import { IconeWhatsApp } from "@/components/Icones";

// A abertura funciona como um palco: o menu troca o conteúdo no lugar (com transição curta)
// em vez de rolar a página. O painel aberto fica no endereço (#unidades etc.) para poder ser compartilhado.
type Painel = "inicio" | "metodologia" | "aula" | "unidades" | "kids";
const PAINEIS: Painel[] = ["inicio", "metodologia", "aula", "unidades", "kids"];

function painelDoEndereco(): Painel {
  const h = window.location.hash.replace("#", "") as Painel;
  return PAINEIS.includes(h) ? h : "inicio";
}

function Voltar({ rotulo, onClick }: { rotulo: string; onClick: () => void }) {
  return (
    <button type="button" className="voltar" onClick={onClick}>
      <span aria-hidden="true">←</span> {rotulo}
    </button>
  );
}

export function Palco() {
  const { hero, paineis, metodologia, aula, experimental, unidades, kids, textos } = site;
  const [painel, setPainel] = useState<Painel>("inicio");

  useEffect(() => {
    const sync = () => setPainel(painelDoEndereco());
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("abrir-painel", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("abrir-painel", sync);
    };
  }, []);

  const abrir = useCallback((p: Painel) => {
    setPainel(p);
    const url = p === "inicio" ? window.location.pathname : `#${p}`;
    window.history.pushState(null, "", url);
    const palco = document.getElementById("palco");
    if (palco && palco.getBoundingClientRect().top < -40) palco.scrollIntoView({ behavior: "smooth" });
    requestAnimationFrame(() => document.getElementById(`painel-${p}`)?.focus({ preventScroll: true }));
  }, []);


  return (
    <section id="palco" className="palco" data-painel={painel}>
      <header className="topo">
        <div className="topo-dentro">
          <button type="button" className="topo-logo" onClick={() => abrir("inicio")} aria-label={`${site.nomeCompleto}, início`}>
            <Logo />
          </button>
          <nav className="topo-nav" aria-label={textos.nav.metodologia}>
            {paineis.menu.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => abrir(m.id as Painel)}
                aria-current={painel === m.id ? "true" : undefined}
              >
                {m.rotulo}
              </button>
            ))}
          </nav>
          <button type="button" className="botao botao-claro topo-cta" onClick={() => abrir("unidades")}>
            {hero.cta}
          </button>
        </div>
      </header>

      <div className="palco-fotos" aria-hidden="true">
        {PAINEIS.map((p) => (
          <Image
            key={p}
            src={paineis.fotos[p]}
            alt=""
            fill
            priority={p === "inicio"}
            sizes="(max-width: 860px) 100vw, 44vw"
            className={painel === p ? "ativa" : undefined}
          />
        ))}
      </div>

      <div className="palco-conteudo">
        {painel === "inicio" && (
          <div id="painel-inicio" className="painel" tabIndex={-1}>
            <h1>{hero.titulo}</h1>
            <p className="hero-lead">{hero.texto}</p>
            <button type="button" id="hero-acoes" className="botao botao-laranja" onClick={() => abrir("unidades")}>
              {hero.cta}
            </button>
            <ul className="palco-menu">
              {paineis.menu.map((m) => (
                <li key={m.id}>
                  <button type="button" onClick={() => abrir(m.id as Painel)}>
                    {m.rotulo}
                    <span aria-hidden="true">→</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {painel === "metodologia" && (
          <div id="painel-metodologia" className="painel" tabIndex={-1}>
            <Voltar rotulo={paineis.voltar} onClick={() => abrir("inicio")} />
            <h2>{metodologia.titulo}</h2>
            <p className="painel-texto">{metodologia.texto}</p>
            <ol className="niveis-lista">
              {metodologia.niveis.map((n, i) => (
                <li key={n.nome}>
                  <span>{i + 1}</span>
                  {n.resumo}
                </li>
              ))}
            </ol>
            <a href="#graduacao" className="link-claro">
              {paineis.verGraduacao}
            </a>
          </div>
        )}

        {painel === "aula" && (
          <div id="painel-aula" className="painel" tabIndex={-1}>
            <Voltar rotulo={paineis.voltar} onClick={() => abrir("inicio")} />
            <h2>{aula.titulo}</h2>
            <ul className="painel-itens">
              {aula.itens.map((it) => (
                <li key={it.titulo}>
                  <h3>{it.titulo}</h3>
                  <p>{it.texto}</p>
                </li>
              ))}
            </ul>
            <h3 className="painel-subtitulo">{experimental.titulo}</h3>
            <ol className="passos">
              {experimental.passos.map((p, i) => (
                <li key={p}>
                  <span className="passo-num">{i + 1}</span>
                  <p>{p}</p>
                </li>
              ))}
            </ol>
            <button type="button" className="botao botao-laranja" onClick={() => abrir("unidades")}>
              {hero.cta}
            </button>
          </div>
        )}

        {painel === "unidades" && (
          <div id="painel-unidades" className="painel painel-largo" tabIndex={-1}>
            <Voltar rotulo={paineis.voltar} onClick={() => abrir("inicio")} />
            <h2>{textos.unidadesTitulo}</h2>
            <ul className="unidades-lista">
              {unidades.map((u) => (
                <li key={u.slug} className="unidade-linha">
                  <div>
                    <h3>{u.nome}</h3>
                    <p className="unidade-endereco">
                      {u.endereco}, {u.bairro}, {u.cidade} ({u.uf})
                    </p>
                    <p className="unidade-horarios">
                      {u.horarios.map((h) => (
                        <span key={h}>{h}</span>
                      ))}
                    </p>
                  </div>
                  <div className="unidade-acoes">
                    <BotaoWhatsApp
                      local="painel-unidades"
                      unidade={u.slug}
                      numero={u.whatsapp}
                      mensagem={site.mensagemUnidade(u.nome)}
                      className="botao botao-laranja botao-pequeno"
                    >
                      <IconeWhatsApp />
                      {textos.agendar}
                    </BotaoWhatsApp>
                    <a href={u.mapa} target="_blank" rel="noopener" className="link-claro">
                      {textos.comoChegar}
                    </a>
                    <a href={`https://www.instagram.com/${u.instagram}/`} target="_blank" rel="noopener" className="link-claro">
                      {textos.instagramUnidade(u.instagram)}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {painel === "kids" && (
          <div id="painel-kids" className="painel" tabIndex={-1}>
            <Voltar rotulo={paineis.voltar} onClick={() => abrir("inicio")} />
            <h2>{kids.titulo}</h2>
            <p className="painel-texto">{kids.texto}</p>
            <a href={kids.instagram} target="_blank" rel="noopener" className="botao botao-claro">
              {kids.cta}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
