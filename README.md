# Tríader — releitura do site

Uma nova versão de [triader.com.br](https://triader.com.br/) que segue o guia `reference/REGRAS.md` e as telas da pasta `reference/`.

## Rodar

```powershell
npm install
npm run dev
```

Para gerar a versão final: `npm run build` (o resultado sai em `dist/`).

## Tecnologias

- **Vite 8 + React 19 + TypeScript**
- **Tailwind CSS v4**: os tokens ficam em `@theme`, no arquivo `src/index.css`
- **Motion**: animações de entrada e palavras que acendem conforme a rolagem
- **Lenis**: rolagem suave, desligada quando o sistema pede movimento reduzido
- **React Router**: rotas das páginas internas
- **Lucide**: ícones
- **Fontes:** Geist, Geist Mono e Instrument Serif (Google Fonts)

## Como as regras foram aplicadas

| Regra | No projeto |
| --- | --- |
| Um fundo, um texto, um acento | Fundo `#0a0c10`, texto `#f4f5f7` e acento no azul Tríader `oklch(0.62 0.21 256)` |
| Nada de branco ou preto puros | O tema escuro usa `ink`; a seção clara usa o off-white `paper` (`#f7f6f2`) |
| Texto secundário com opacidade | Usa `text-snow/60`, sem criar cinzas novos |
| Bordas de 1 px com baixa opacidade | `border-white/8` e `border-ink/10` |
| Títulos grandes e apertados | Classe `display`: peso 600, tracking `-0.04em`, entrelinha 0.98 |
| Mono como tempero | Classe `eyebrow`: rótulos "01 · O problema" e logs em Geist Mono |
| Serifa só em um destaque | "*crescimento*" no hero e "*A gente cuida disso*" na promessa |
| Base de 4 px | Escala padrão do Tailwind; o container tem 1240 px |
| Um único estilo de botão | Todos os botões são pílulas de 48 px de altura |

## Referências usadas

- **home1 (Raycast):** navbar em pílula flutuante
- **menu1 / menu2 (Baukit, Mora):** mega-menu de "Serviços" com ícones e um card de destaque
- **footer1 / footer2 (Outway, Cronicle):** wordmark gigante cortado no rodapé e seção clara em off-white
- **Efeito Teletype (CSS puro):** classe `.fx-typewriter` em `src/index.css`. Use `style="--chars: N"` com o número de caracteres; as cores vêm de `--ink`, `--ink-2` e `--ink-3`.
- **home3 (Auros):** sobretítulo em pílula e conteúdo centralizado

## Direção visual

Site **clean**, com foco em suporte ao cliente, desenvolvimento de sites e sistemas: fundo escuro liso com um único brilho azul, fotos reais do time, cards com borda de 1 px e nada de elementos decorativos (terminais, alertas, cores extras).

## Páginas

| Rota | Conteúdo |
| --- | --- |
| `/` | Home: hero, problema, serviços, diferenciais, sobre, clientes, depoimentos |
| `/sobre` | História, números, valores, processo em 4 etapas, diferenciais, time, clientes e 4 depoimentos |
| `/servicos` | As três frentes de atuação, com foto ou painel de números |
| `/servicos/suporte-wordpress` | Benefícios, diferenciais, planos (R$ 97 / R$ 147 / sob consulta), como funciona e portfólio |
| `/servicos/desenvolvimento-sites` | Benefícios, diferenciais e portfólio com 15 sites (com link para cada um) |
| `/servicos/sistemas-web` | Benefícios, diferenciais e portfólio com 14 sistemas |
| `/contato` | Canais diretos e formulário que abre o WhatsApp com a mensagem pronta |
| qualquer outra | Página 404 |

Todos os textos vêm do site atual (triader.com.br e suportedesites.triader.com.br) e ficam em `src/lib/content.ts`.

## Estrutura

```
src/
  App.tsx              rotas, layout e rolagem suave
  index.css            tokens e utilitários (container-x, section-y, eyebrow, display)
  lib/content.ts       todos os textos, serviços, planos, portfólio, time e depoimentos
  components/ui.tsx    Logo, Button, SmartLink, Eyebrow, Reveal, PageHero, Crumbs
  sections/            blocos da home + Navbar, Footer, CtaBlock e NotFound
  pages/               HomePage, SobrePage, ServicosPage, ServicoPage, ContatoPage
```

## Publicação

Por ser um site de página única (SPA), o servidor precisa devolver o `index.html` para qualquer rota. Na Vercel, o preset de Vite já cuida disso. Na Netlify, crie `public/_redirects` com `/* /index.html 200`. Num Apache/cPanel, use um `.htaccess` com fallback para `index.html`.

## O que ainda precisa ser feito

- O logo é um SVG novo (três nós formando a "tríade"). Para usar o logo oficial, troque o componente `Logo` em `src/components/ui.tsx`.
- As fotos `public/images/team-developer.jpg` e `team-support.jpg` vieram do site atual. Os clientes ainda aparecem só pelo nome, e o time com as iniciais.
- O formulário de contato não envia e-mail: ele abre o WhatsApp com o texto preenchido. Para enviar direto, é preciso um serviço como Formspree, Resend ou um endpoint próprio.
