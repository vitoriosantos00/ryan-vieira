# Ryan Vieira | Psicologia — Landing page

Site estático de apresentação profissional de **Ryan Vieira**, da área da Psicologia, com trajetória ligada a pesquisa, estudos e projetos na área social.

## Objetivo

Oferecer uma presença digital autoral, acolhedora e profissional para que o visitante entenda rapidamente quem é Ryan Vieira, conheça sua trajetória (incluindo o grupo de pesquisa GPSAI/UFS e o projeto OPPES) e encontre um jeito simples de entrar em contato, hoje pelo Instagram **@ryanvieirae**.

O site não coleta dados, não usa cookies, não tem formulários e não faz rastreamento.

---

## Identidade visual

**Conceito:** *Psicologia, escuta e contexto.* Uma estética editorial, com espaço amplo, linhas finas, formas orgânicas discretas e composição assimétrica.

| Token | Cor | Uso |
|---|---|---|
| `--color-primary` | `#263D36` | Verde profundo: títulos, botões, ancoragem |
| `--color-primary-soft` | `#A5AA91` | Verde-sálvia: detalhes e ornamentos |
| `--color-background` | `#F7F4ED` | Off-white: fundo predominante |
| `--color-sand` / `--color-sand-light` | `#E7DFD2` / `#EFE9DF` | Areia: seções alternadas |
| `--color-accent` | `#98765E` | Terracota: acentos decorativos |
| `--color-accent-strong` | `#7F5F49` | Terracota legível, para textos pequenos (contraste AA) |
| `--color-text` | `#403630` | Grafite quente: texto |

**Tipografia:** Cormorant Garamond (títulos, assinatura) e DM Sans (texto e interface). As duas ficam **hospedadas no próprio projeto** (`assets/fonts/`), sem Google Fonts e sem requisições externas, e usam a licença SIL Open Font License (os arquivos de licença estão na mesma pasta).

**Logo:** um monograma RV de traço fino, em que a perna do "R" forma o primeiro braço do "V", dentro de um círculo aberto (uma referência discreta à escuta). Arquivos em `assets/logo/`:

| Arquivo | Versão |
|---|---|
| `logo-horizontal-claro.svg` / `-escuro.svg` / `-mono.svg` | Horizontal: fundo claro, fundo escuro, monocromática |
| `logo-vertical-claro.svg` / `-escuro.svg` / `-mono.svg` | Vertical: mesmas variações |
| `monograma-claro.svg` / `-escuro.svg` / `-mono.svg` | Monograma isolado (redes sociais, materiais) |
| `png/*.png` | Exportações em PNG com as fontes corretas (use estas fora do site) |
| `assets/icons/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `icon-512.png` | Favicon e ícones |

> Os SVGs de logo com texto dependem de a fonte Cormorant Garamond estar instalada no computador onde forem abertos. Fora do site, prefira as versões em PNG.

---

## Tecnologias

- HTML5 semântico
- CSS3 (Custom Properties, Grid, Flexbox, `clamp()`)
- JavaScript vanilla, mínimo (cerca de 130 linhas)
- SVG para logo, ícones e ornamentos
- Hospedagem estática: Vercel (compatível com GitHub Pages, Netlify etc.)

Não usa frameworks, bibliotecas, backend, banco de dados, APIs, CMS nem dependências instaláveis.

## Estrutura

```text
ryan-vieira-psicologia/
├── index.html                 # Estrutura e conteúdo
├── README.md
├── vercel.json                # Headers de segurança e cache
├── robots.txt
├── sitemap.xml
├── .gitignore
├── css/
│   ├── identidade-visual.css  # Fontes, paleta, tipografia, raios, sombras, espaçamentos
│   ├── style.css              # Layout e componentes (mobile-first)
│   └── responsive.css         # Media queries (480 / 768 / 1024 / 1280 / 1600)
├── js/
│   └── script.js              # Menu mobile, header ao rolar, menu ativo, ano no rodapé
└── assets/
    ├── fonts/                 # Fontes WOFF2 + licenças OFL
    ├── icons/                 # Favicons
    ├── logo/                  # Logo em todas as versões (+ png/)
    └── images/
        ├── og-image.png       # Imagem de compartilhamento (1200×630)
        ├── profile/           # Fotografias reais de Ryan (a inserir)
        └── research/          # Imagens de pesquisa (opcional)
```

## Seções da página

| Âncora | Seção | Situação |
|---|---|---|
| `#inicio` | Hero: nome, identificação, chamada e fotografia | Foto em espaço reservado |
| `#sobre` | Sobre mim | Texto baseado só nas informações fornecidas, com nota "Em atualização" |
| `#trajetoria` | Linha do tempo, destaques GPSAI/UFS e OPPES, link do Lattes | Detalhes marcados como "A confirmar" |
| `#pesquisa` | Pesquisa e dimensão social | Detalhes das pesquisas marcados como "Em atualização" |
| `#psicologia` | Perspectiva sobre a experiência humana | Marcado como "Texto provisório" |
| `#atendimento` | Informações de atendimento | **Oculta** (atributo `hidden`) até haver dados confirmados |
| `#instagram` | Destaque do Instagram | Pronta |
| `#contato` | Instagram e Lattes; espaços comentados para WhatsApp e e-mail | Pronta |

---

## Executar localmente

Não precisa instalar nada. Escolha uma opção:

```bash
# Opção 1: Python (já vem no macOS e na maioria dos Linux)
cd ryan-vieira-psicologia
python3 -m http.server 8000
# abra http://localhost:8000

# Opção 2: extensão "Live Server" do VS Code
```

Abrir o `index.html` direto com dois cliques também funciona. Mesmo assim, use um servidor local para testar como o site vai se comportar publicado.

## Publicar na Vercel (gratuito)

1. Crie um repositório no GitHub e envie os arquivos:
   ```bash
   git init
   git add .
   git commit -m "Landing page Ryan Vieira | Psicologia"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/ryan-vieira-psicologia.git
   git push -u origin main
   ```
2. Entre em <https://vercel.com>, faça login com o GitHub e clique em **Add New → Project**.
3. Importe o repositório. Em **Framework Preset**, escolha **Other**. Não há comando de build nem pasta de saída a configurar.
4. Clique em **Deploy**. Cada novo `git push` publica uma atualização automaticamente.

**Endereço do site:** os arquivos usam `https://ryan-vieira-psicologia.vercel.app/`, o endereço que a Vercel costuma gerar para um projeto com esse nome. Se o endereço final for outro (ou se houver um domínio próprio), substitua-o em:
- `index.html`: tags `canonical`, `og:url` e `og:image`
- `robots.txt`
- `sitemap.xml`

**GitHub Pages:** o site funciona sem alterações. O `vercel.json` é ignorado lá, e a CSP continua valendo pela tag `<meta>` do `index.html`.

---

## Manutenção

### Alterar a identidade visual
Edite **apenas** `css/identidade-visual.css`: cores, fontes, tamanhos, raios, sombras e espaçamentos são variáveis. `style.css` e `responsive.css` não têm cores fixas, só usam essas variáveis.

Para trocar de fonte: coloque os novos `.woff2` em `assets/fonts/`, atualize os `@font-face` e as variáveis `--font-heading` / `--font-body` e ajuste os dois `<link rel="preload">` no `<head>` do `index.html`.

### Alterar textos
Todo o conteúdo está no `index.html`, organizado em blocos comentados (`<!-- ===== SOBRE ===== -->` etc.).

### Inserir imagens reais
1. Exporte as fotos em **WebP** (ou JPG), com cerca de 1440 px no lado maior para a hero e 1100 px para a seção Sobre, mantendo a proporção **4:5**.
2. Salve em `assets/images/profile/`, por exemplo `ryan-vieira-hero.webp`.
3. No `index.html`, dentro de `.hero__visual`, troque o bloco `<div class="photo-placeholder">…</div>` pela tag `<img>` que já está no comentário logo acima dele:
   ```html
   <img class="photo" src="assets/images/profile/ryan-vieira-hero.webp"
        width="720" height="900" alt="Retrato de Ryan Vieira" fetchpriority="high">
   ```
4. Se quiser uma foto na seção Sobre, descomente o `<img class="photo about__photo" …>` no cabeçalho da seção. Ela já usa `loading="lazy"`.

Use apenas fotografias do próprio Ryan, com autorização.

### Atualizar a apresentação profissional
Seção `#sobre`. Depois de conferir no Lattes:
- complete os parágrafos com formação e atuação;
- acrescente itens na lista `<dl class="facts">` (por exemplo, Formação ou CRP, **somente se confirmados**);
- remova o parágrafo `<p class="note-draft">` quando o conteúdo estiver revisado.

### Atualizar a trajetória acadêmica
Seção `#trajetoria`:
- **Linha do tempo:** cada `<li class="timeline__item">` é uma etapa. Troque o texto de `<span class="timeline__when">` por um ano ou período (ex.: `2021 — 2025`) e duplique o `<li>` para incluir novas etapas.
- **GPSAI/UFS e OPPES:** complete os `<article class="highlight">` com nome completo, objetivos e função. Para incluir um link institucional confirmado, adicione dentro do `article`:
  `<a href="URL-OFICIAL" target="_blank" rel="noopener noreferrer">Página do grupo</a>`
- Apague os `<p class="note-draft …">` à medida que cada informação for confirmada.

### Publicar a seção de atendimento
Em `<section id="atendimento" … hidden>`: preencha os itens, remova o atributo `hidden` e acrescente `<li><a href="#atendimento">Atendimento</a></li>` no menu. Não publique preços, modalidades ou locais que não tenham sido confirmados.

### Atualizar links e contatos
- **Instagram:** procure `instagram.com/ryanvieirae` no `index.html` (aparece no hero, na seção Instagram, em Contato e no rodapé).
- **WhatsApp / e-mail:** na seção `#contato` há dois blocos comentados. Descomente o bloco e preencha `https://wa.me/55DDDNUMERO` (só números) ou `mailto:`.
- Todo link externo deve manter `target="_blank" rel="noopener noreferrer"`.

### Remover as marcações de conteúdo provisório
As notas visíveis usam a classe `note-draft`. Procure por `note-draft` no `index.html` para ver tudo o que ainda precisa de revisão.

---

## Segurança

- **CSP restritiva** (`default-src 'none'`) enviada por header HTTP (`vercel.json`) e também por `<meta>` (para hospedagens sem headers). Ela só permite scripts, estilos, fontes e imagens do próprio domínio.
- `frame-ancestors 'none'` e `X-Frame-Options: DENY` impedem que o site seja exibido dentro de outro (clickjacking).
- Também configurados: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (câmera, microfone, geolocalização etc. desativados), `Strict-Transport-Security` e `Cross-Origin-Opener-Policy`.
- Não há scripts inline, `style=""`, `innerHTML`, `eval` nem `new Function`. O JavaScript só altera classes, atributos e `textContent`.
- Não há nenhuma dependência de terceiros.

**Ao editar:**
- não adicione `<script>` ou `style="..."` dentro do HTML, porque a CSP vai bloqueá-los. Use os arquivos em `css/` e `js/`;
- se um dia incluir um serviço externo, libere só aquele domínio na CSP, nos dois lugares (`vercel.json` e `<meta>`);
- nunca coloque senhas, tokens ou chaves no projeto: tudo nele é público;
- não crie formulários que peçam informações de saúde.

## Limitações

- Site estático, de uma página: não há envio de mensagens, agendamento nem área restrita.
- O Currículo Lattes não pôde ser acessado automaticamente durante a construção. Por isso formação, datas, funções, descrição do GPSAI e do OPPES e registro profissional ainda **não foram incluídos** e estão sinalizados no próprio site.
- A seção de Instagram só leva ao perfil. Ela não mostra publicações, porque isso exigiria API ou widget de terceiros.
- A fotografia ainda é um espaço reservado.
- Os headers HTTP de segurança dependem da hospedagem. Na Vercel, eles vêm do `vercel.json`. No GitHub Pages, vale só a CSP por `<meta>`, sem `frame-ancestors`.
