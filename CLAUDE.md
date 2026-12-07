@AGENTS.md

# Site Lavoyer Calistenia, rede (padrão UC Site Kit, protocolo v5)

- Capa: abertura animada (símbolo sobe os sete degraus), headline sobre a foto e três cartões; "Agendar" abre as unidades na própria capa (#agendar). Publicada em 07/12; a versão anterior, em painéis, está no ramo `versao-paineis`.
- Conteúdo, contatos, fotos e IDs públicos: só em `site.config.ts`. Componentes não têm texto fixo de cliente.
- Rastreamento: `lib/tracking.ts`. Toda conversão chama `registrarConversao(evento)`, que empurra no dataLayer
  (o GTM distribui para GA4, Google Ads e Meta) e grava em `public.site_leads` via RPC `registrar_lead_site`.
  Eventos: whatsapp_click, form_submit, call_click. Nunca disparar fbq/gtag direto no código: tudo passa pelo GTM.
- Segredos (token CAPI etc.) nunca entram no código nem no Supabase de briefing: só variáveis da Vercel.
- Briefing de origem: `public.site_briefings` (Supabase uc-dashboard), site em `public.sites` com slug `lavoyer`.
- Cada unidade tem WhatsApp próprio: o clique envia `unidade` (slug) no evento, e o GTM dispara o pixel da unidade.
- As páginas das unidades (subdomínios, ex.: brasilia.lavoyer.com.br) são projetos separados e não são linkadas daqui.
- Antes de publicar: `npm run build` sem erro, Lighthouse mobile 90+, testar o clique no WhatsApp de cada unidade.
- Copy em português do Brasil, sem travessão, sem rótulos em caixa alta.
