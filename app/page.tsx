import Image from "next/image";
import Link from "next/link";
import { site } from "@/site.config";
import { sizesCobrindo, CAIXAS } from "@/lib/sizes";
import { Logo, Simbolo } from "@/components/Logo";
import { Intro } from "@/components/Intro";
import { AbrirUnidades, ControlePainel, Voltar } from "@/components/PainelCapa";
import { Animacoes } from "@/components/Animacoes";
import { BotaoWhatsApp } from "@/components/BotaoWhatsApp";
import { BarraMobile } from "@/components/BarraMobile";
import { IconeWhatsApp } from "@/components/Icones";

function Seta() {
  return (
    <span className="seta" aria-hidden="true">
      →
    </span>
  );
}

export default function Home() {
  const { hero, metodologia, graduacao, aula, experimental, kids, frase, perguntas, textos, unidades } = site;

  return (
    <>
      <Intro />
      <main>
        {/* Capa: headline sobre a foto e três cartões flutuando por cima */}
        <section id="capa" className="capa" data-painel="inicio">
          <header className="topo">
            <a href="#capa" className="topo-logo" aria-label={`${site.nomeCompleto}, início`}>
              <Logo />
            </a>
            <nav className="topo-nav" aria-label={textos.nav.metodologia}>
              <a href="#conheca">{textos.nav.metodologia}</a>
              <a href="#unidades">{textos.nav.unidades}</a>
              <a href={kids.link}>{textos.nav.kids}</a>
              <a href="#duvidas">{textos.nav.duvidas}</a>
            </nav>
            <AbrirUnidades className="botao botao-claro topo-cta">{hero.cta}</AbrirUnidades>
          </header>

          <div className="capa-foto">
            <Image src={hero.foto} alt={hero.fotoAlt} fill priority sizes="(max-width: 860px) 100vw, 62vw" />
          </div>

          <div className="capa-conteudo capa-inicio">
            <h1 className="capa-titulo">{hero.titulo}</h1>
            <ul className="cartoes">
              {hero.cartoes.map((c, i) => {
                const miolo = (
                  <>
                    <span className="cartao-texto">
                      <span className="cartao-etiqueta">{c.etiqueta}</span>
                      <span className="cartao-titulo">{c.titulo}</span>
                    </span>
                    <Seta />
                  </>
                );
                return (
                  <li key={c.titulo} style={{ "--i": i } as React.CSSProperties}>
                    {c.acao === "agendar" ? (
                      <AbrirUnidades className="cartao cartao-principal">{miolo}</AbrirUnidades>
                    ) : (
                      <a href={c.href} className="cartao">
                        {miolo}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Painel de unidades: abre no lugar da capa, como na versão em painéis */}
          <div id="painel-unidades" className="capa-conteudo capa-unidades" tabIndex={-1}>
            <div className="painel-unidades">
              <Voltar className="voltar">{textos.voltar}</Voltar>
              <h2>{textos.unidadesTitulo}</h2>
              <ul className="unidades-lista">
                {unidades.map((u) => (
                  <li key={u.slug} className="unidade-linha">
                    <div className="unidade-mini">
                      {u.foto ? (
                        <Image src={u.foto} alt={u.fotoAlt ?? textos.fotoUnidadeAlt(u.nome)} fill sizes="88px" />
                      ) : (
                        <Simbolo className="unidade-simbolo" />
                      )}
                    </div>
                    <div className="unidade-info">
                      <h3>{u.nome}</h3>
                      <p className="unidade-linha-endereco">
                        {u.endereco}, {u.bairro}, {u.cidade} ({u.uf})
                      </p>
                      <p className="unidade-linha-horarios">
                        {u.horarios.map((h) => (
                          <span key={h}>{h}</span>
                        ))}
                      </p>
                      <div className="unidade-linha-acoes">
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
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Conheça a Lavoyer: método (escada que acende) e aula */}
        <section id="conheca" className="secao conheca">
          <div className="secao-dentro">
            <div className="conheca-intro">
              <div>
                <h2 data-revela>{metodologia.titulo}</h2>
                <p data-revela>{metodologia.texto}</p>
              </div>
              <div className="conheca-foto" data-revela>
                <Image src={metodologia.foto} alt={metodologia.fotoAlt} fill sizes={sizesCobrindo(metodologia.foto, CAIXAS.conheca)} />
              </div>
            </div>

            <ol className="escada" aria-label={metodologia.titulo}>
              {metodologia.niveis.map((n, i) => (
                <li key={n.nome} className="degrau" data-acende style={{ "--i": i } as React.CSSProperties}>
                  <span className="degrau-num">{i + 1}</span>
                  <h3>{n.nome}</h3>
                  <p>{n.texto}</p>
                </li>
              ))}
            </ol>

            <div className="aula">
              <div className="aula-foto" data-revela>
                <Image src={aula.foto} alt={aula.fotoAlt} fill sizes={sizesCobrindo(aula.foto, CAIXAS.aula)} />
              </div>
              <div>
                <h2 data-revela>{aula.titulo}</h2>
                <ul className="aula-itens">
                  {aula.itens.map((it) => (
                    <li key={it.titulo} data-revela>
                      <h3>{it.titulo}</h3>
                      <p>{it.texto}</p>
                    </li>
                  ))}
                </ul>
                <h3 className="passos-titulo" data-revela>
                  {experimental.titulo}
                </h3>
                <ol className="passos">
                  {experimental.passos.map((p, i) => (
                    <li key={p} data-revela>
                      <span className="passo-num">{i + 1}</span>
                      <p>{p}</p>
                    </li>
                  ))}
                </ol>
                <AbrirUnidades className="botao botao-laranja">{hero.cta}</AbrirUnidades>
              </div>
            </div>
          </div>
        </section>

        <section id="graduacao" className="secao graduacao">
          <div className="secao-dentro">
            <div className="graduacao-intro">
              <h2 data-revela>{graduacao.titulo}</h2>
              <p data-revela>{graduacao.texto}</p>
            </div>
            <div className="frase-fotos">
              {frase.fotos.map((f) => (
                <div key={f.src} className="frase-foto" data-revela>
                  <Image src={f.src} alt={f.alt} fill sizes={sizesCobrindo(f.src, CAIXAS.frase)} />
                </div>
              ))}
            </div>
            <ul className="graduacao-destaques">
              {graduacao.destaques.map((d) => (
                <li key={d.titulo} data-revela>
                  <h3>{d.titulo}</h3>
                  <p>{d.texto}</p>
                </li>
              ))}
            </ul>
            <p className="frase-texto" data-revela>
              {frase.texto}
            </p>
          </div>
        </section>

        <section id="unidades" className="secao unidades">
          <div className="secao-dentro">
            <h2 data-revela>{textos.unidadesTitulo}</h2>
          </div>
          <div className="carrossel">
            <ul className="carrossel-trilho" data-carrossel>
              {unidades.map((u) => (
                <li key={u.slug} className="unidade">
                  <div className="unidade-foto">
                    {u.foto ? (
                      <Image src={u.foto} alt={u.fotoAlt ?? textos.fotoUnidadeAlt(u.nome)} fill sizes={sizesCobrindo(u.foto, CAIXAS.unidade)} />
                    ) : (
                      <Simbolo className="unidade-simbolo" />
                    )}
                  </div>
                  <div className="unidade-corpo">
                    <h3>{u.nome}</h3>
                    <p className="unidade-endereco">
                      {u.endereco}, {u.bairro}, {u.cidade} ({u.uf})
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
                        className="botao botao-laranja botao-pequeno"
                      >
                        <IconeWhatsApp />
                        {textos.agendar}
                      </BotaoWhatsApp>
                      <a href={u.mapa} target="_blank" rel="noopener" className="link">
                        {textos.comoChegar}
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="carrossel-barra" aria-hidden="true">
              <span />
            </div>
          </div>
        </section>

        <section id="kids" className="kids">
          <div className="kids-foto">
            <Image src={kids.foto} alt={kids.fotoAlt} fill sizes="(max-width: 860px) 280vw, 100vw" /* no celular a faixa fica em pé e corta as laterais da foto */ />
          </div>
          <div className="secao-dentro kids-conteudo">
            <h2 data-revela>{kids.titulo}</h2>
            <p data-revela>{kids.texto}</p>
            <a href={kids.link} className="botao botao-claro" data-revela>
              {kids.cta}
              <Seta />
            </a>
          </div>
        </section>

        <section id="duvidas" className="secao duvidas">
          <div className="secao-dentro duvidas-grade">
            <h2 data-revela>{textos.duvidasTitulo}</h2>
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

      <ControlePainel />
      <Animacoes />
      <BarraMobile alvo="capa">{hero.cta}</BarraMobile>
    </>
  );
}
