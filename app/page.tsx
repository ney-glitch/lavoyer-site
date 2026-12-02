import Image from "next/image";
import Link from "next/link";
import { site } from "@/site.config";
import { Logo, Simbolo } from "@/components/Logo";
import { BotaoWhatsApp } from "@/components/BotaoWhatsApp";
import { BarraMobile } from "@/components/BarraMobile";

function IconeWhatsApp() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="icone">
      <path d="M20.52 3.48A11.94 11.94 0 0 0 12.04 0C5.5 0 .2 5.3.2 11.84c0 2.09.55 4.12 1.6 5.92L0 24l6.4-1.68a11.8 11.8 0 0 0 5.63 1.44h.01c6.54 0 11.84-5.3 11.84-11.84 0-3.16-1.23-6.13-3.36-8.44ZM12.04 21.4h-.01a9.6 9.6 0 0 1-4.9-1.34l-.35-.21-3.8 1 1.01-3.7-.23-.38a9.55 9.55 0 0 1-1.47-5.13c0-5.28 4.3-9.58 9.6-9.58 2.56 0 4.97 1 6.78 2.82a9.53 9.53 0 0 1 2.8 6.78c0 5.28-4.3 9.58-9.58 9.58Zm5.26-7.17c-.29-.14-1.7-.84-1.96-.94-.27-.1-.46-.14-.65.15-.19.29-.75.94-.92 1.13-.17.19-.34.22-.63.07-.29-.14-1.21-.45-2.31-1.43-.85-.76-1.43-1.7-1.6-1.99-.17-.29-.02-.44.13-.59.13-.13.29-.34.43-.51.15-.17.19-.29.29-.48.1-.19.05-.36-.02-.51-.07-.14-.65-1.57-.89-2.15-.23-.56-.47-.49-.65-.5h-.55c-.19 0-.5.07-.77.36-.26.29-1 .98-1 2.4 0 1.41 1.03 2.78 1.17 2.97.14.19 2.03 3.1 4.92 4.35.69.3 1.22.47 1.64.61.69.22 1.32.19 1.81.11.55-.08 1.7-.69 1.94-1.36.24-.67.24-1.25.17-1.36-.07-.12-.26-.19-.55-.33Z" />
    </svg>
  );
}

export default function Home() {
  const { hero, metodologia, aula, experimental, unidades, frase, perguntas, textos, kids } = site;

  return (
    <>
      <header className="topo">
        <div className="topo-dentro">
          <a href="#inicio" aria-label={`${site.nomeCompleto}, início`}>
            <Logo />
          </a>
          <nav className="topo-nav" aria-label={textos.nav.metodologia + ", " + textos.nav.unidades + ", " + textos.nav.duvidas}>
            <a href="#metodologia">{textos.nav.metodologia}</a>
            <a href="#unidades">{textos.nav.unidades}</a>
            <a href="#duvidas">{textos.nav.duvidas}</a>
          </nav>
          <a href="#unidades" className="botao botao-claro topo-cta">
            {hero.cta}
          </a>
        </div>
      </header>

      <main id="inicio">
        <section className="hero">
          <div className="hero-foto">
            <Image src={hero.foto} alt={hero.fotoAlt} fill priority sizes="(max-width: 860px) 100vw, 44vw" />
          </div>
          <div className="hero-texto">
            <h1>{hero.titulo}</h1>
            <p className="hero-lead">{hero.texto}</p>
            <a href="#unidades" id="hero-acoes" className="botao botao-laranja">
              {hero.cta}
            </a>
            <ul className="hero-unidades" aria-label={textos.nav.unidades}>
              {unidades.map((u) => (
                <li key={u.slug}>
                  <a href={`#unidade-${u.slug}`}>{u.nome}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="metodologia" className="secao metodologia">
          <div className="secao-dentro">
            <div className="metodologia-intro">
              <h2>{metodologia.titulo}</h2>
              <p>{metodologia.texto}</p>
            </div>
            <ol className="escada" aria-label={metodologia.titulo}>
              {metodologia.niveis.map((n, i) => (
                <li key={n.nome} className="degrau" style={{ "--i": i } as React.CSSProperties}>
                  <span className="degrau-num">{i + 1}</span>
                  <h3>{n.nome}</h3>
                  <p>{n.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="secao aula">
          <div className="secao-dentro aula-grade">
            <div className="aula-foto">
              <Image src={aula.foto} alt={aula.fotoAlt} fill sizes="(max-width: 860px) 100vw, 40vw" />
            </div>
            <div>
              <h2>{aula.titulo}</h2>
              <ul className="aula-lista">
                {aula.itens.map((it) => (
                  <li key={it.titulo}>
                    <h3>{it.titulo}</h3>
                    <p>{it.texto}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="secao experimental">
          <div className="secao-dentro">
            <h2>{experimental.titulo}</h2>
            <ol className="passos">
              {experimental.passos.map((p, i) => (
                <li key={p}>
                  <span className="passo-num">{i + 1}</span>
                  <p>{p}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="unidades" className="secao unidades">
          <div className="secao-dentro">
            <h2>{textos.unidadesTitulo}</h2>
            <div className="unidades-grade">
              {unidades.map((u) => (
                <article key={u.slug} id={`unidade-${u.slug}`} className="unidade">
                  <div className="unidade-foto">
                    {"foto" in u && u.foto ? (
                      <Image src={u.foto} alt={textos.fotoUnidadeAlt(u.nome)} fill sizes="(max-width: 860px) 100vw, 45vw" />
                    ) : (
                      <div className="unidade-sem-foto">
                        <Simbolo className="unidade-simbolo" />
                      </div>
                    )}
                  </div>
                  <div className="unidade-corpo">
                    <h3>{u.nome}</h3>
                    <p className="unidade-endereco">
                      {u.endereco}
                      <br />
                      {u.bairro}, {u.cidade} ({u.uf})
                    </p>
                    <ul className="unidade-horarios">
                      {u.horarios.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                    <div className="unidade-acoes">
                      <BotaoWhatsApp
                        local="card-unidade"
                        unidade={u.slug}
                        numero={u.whatsapp}
                        mensagem={site.mensagemUnidade(u.nome)}
                        className="botao botao-laranja"
                      >
                        <IconeWhatsApp />
                        {textos.agendar}
                      </BotaoWhatsApp>
                      <a href={u.mapa} target="_blank" rel="noopener" className="link-mapa">
                        {textos.comoChegar}
                      </a>
                      <a href={`https://www.instagram.com/${u.instagram}/`} target="_blank" rel="noopener" className="link-mapa">
                        {textos.instagramUnidade(u.instagram)}
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="secao frase">
          <div className="secao-dentro">
            <p className="frase-texto">{frase.texto}</p>
            <div className="frase-fotos">
              {frase.fotos.map((f) => (
                <div key={f.src} className="frase-foto">
                  <Image src={f.src} alt={f.alt} fill sizes="(max-width: 860px) 33vw, 380px" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="secao kids">
          <div className="secao-dentro kids-grade">
            <h2>{kids.titulo}</h2>
            <div>
              <p>{kids.texto}</p>
              <a href={kids.instagram} target="_blank" rel="noopener" className="botao botao-kids">
                {kids.cta}
              </a>
            </div>
          </div>
        </section>

        <section id="duvidas" className="secao duvidas">
          <div className="secao-dentro duvidas-grade">
            <h2>{textos.duvidasTitulo}</h2>
            <div>
              {perguntas.map((q) => (
                <details key={q.p} className="pergunta">
                  <summary>{q.p}</summary>
                  <p>{q.r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="rodape">
        <div className="secao-dentro rodape-grade">
          <div>
            <Logo />
            <p className="rodape-nota">{textos.rodapeNota}</p>
            <a href={site.instagram} target="_blank" rel="noopener" className="rodape-insta">
              {site.instagramHandle}
            </a>
          </div>
          <ul className="rodape-unidades">
            {unidades.map((u) => (
              <li key={u.slug}>
                <strong>{u.nome}</strong>
                <BotaoWhatsApp
                  local="rodape"
                  unidade={u.slug}
                  numero={u.whatsapp}
                  mensagem={site.mensagemUnidade(u.nome)}
                  className="rodape-whats"
                >
                  {u.whatsappExibicao}
                </BotaoWhatsApp>
              </li>
            ))}
          </ul>
        </div>
        <div className="secao-dentro rodape-base">
          <span>© {new Date().getFullYear()} {site.nomeCompleto}</span>
          <Link href="/privacidade">{textos.privacidade}</Link>
        </div>
      </footer>

      <BarraMobile alvo="hero-acoes" destino="unidades">
        {hero.cta}
      </BarraMobile>
    </>
  );
}
