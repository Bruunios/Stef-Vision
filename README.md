# Stef Vision — Design System

**Stef Vision** é uma loja de roupas com identidade visual forte: estética anime/streetwear, cores vibrantes e atitude. A marca é jovem, confiante e urbana — direcionada a jovens que se identificam com cultura pop, esporte e moda de rua.

---

## Sources

- **Logo**: `assets/logo.png` — Ilustração anime de 3 personagens com texto "Stef Vision"
- **Reference sites (design inspiration)**:
  - Linear (`Linear – The system for product development_files/`) — dark minimal UI, tipografia precisa
  - Resend (`Resend · Email for developers_files/`) — Tailwind, fonts customizadas, dark/light theme
  - Wope (`Wope_ The New Era of SEO Research_files/`) — hero sections, gradientes

---

## CONTENT FUNDAMENTALS

### Tom de voz
- **Confiante e direto**: sem rodeios. "Vista o que você é." Não "Descubra sua essência pessoal."
- **Jovem e urbano**: gírias controladas, frases curtas, energia alta
- **Inspirador mas acessível**: não é elitista — é de rua, para todos
- **Português brasileiro** como língua primária. Inglês pode aparecer em tags/labels de produto (ex: "New Drop", "Sold Out")

### Casos / Casing
- Títulos de seção: **CAIXA ALTA** (ex: "NOVA COLEÇÃO", "MAIS VENDIDOS")
- Subtítulos e corpo: Sentença normal
- CTAs: Caixa alta curta ("COMPRAR AGORA", "VER LOOKS")
- Nome da marca: sempre "Stef Vision" — nunca "STEF VISION" ou "stef vision" em contextos formais

### Exemplos de copy
- "Vista o que você é."
- "Nova coleção. Novo movimento."
- "Feito pra quem não passa despercebido."
- "Drop exclusivo — enquanto durar o estoque."
- "Seu estilo, sua visão."

### Emoji
Emoji são usados com moderação em contextos informais (redes sociais, banners de promoção). Ex: 🔥 para novidades, ✨ para destaques. Não usar em títulos principais ou produto cards.

---

## VISUAL FOUNDATIONS

### Cores
- **Vermelho Stef** `#D4182A` — primária, agressiva, marca
- **Marinho Profundo** `#12143E` — fundo escuro, outlines do logo
- **Rosa Faísca** `#FF6BA0` — acento, sparkles, detalhes femininos
- **Branco Puro** `#FFFFFF` — superfícies claras, texto em fundo escuro
- **Preto Carbono** `#0A0A0A` — fundo principal dark mode
- **Cinza Mínimo** `#1A1A2E` — fundo de cards no dark mode
- **Cinza Texto** `#888899` — texto secundário

### Tipografia
- **Display**: "Syne" (Google Fonts) — bold, geométrico, moderno. Usado em títulos de hero, seções.
- **Body**: "DM Sans" (Google Fonts) — legível, neutro, clean. Usado em parágrafos, labels, UI.
- **Mono**: "JetBrains Mono" — SKUs, códigos de produto, tamanhos.
- Fallback: system-ui, sans-serif

### Escala Tipográfica
- `--text-hero`: 72px / 80px line-height, Syne 800
- `--text-h1`: 48px, Syne 700
- `--text-h2`: 32px, Syne 700
- `--text-h3`: 24px, Syne 600
- `--text-body-lg`: 18px, DM Sans 400
- `--text-body`: 16px, DM Sans 400
- `--text-sm`: 14px, DM Sans 400
- `--text-xs`: 12px, DM Sans 500

### Backgrounds
- Dark mode é o padrão: `#0A0A0A` como base
- Cards usam `#1A1A2E` com borda sutil `rgba(255,255,255,0.07)`
- Hero sections podem usar gradiente escuro com red/navy overlay
- Imagens de produto em fundo neutro cinza claro (#F0F0F0) para contraste

### Animações
- Transições: `0.15s ease-in-out` para hover states
- Fade-in de conteúdo: `0.25s ease`
- Sem bounce ou spring excessivo — suave, confiante
- Hover em cards: leve `translateY(-4px)` + shadow

### Hover States
- Botões primários: escurece background 10%
- Links: underline deslizante de baixo para cima
- Cards de produto: `translateY(-4px)`, sombra aumenta

### Press / Active States
- Botões: `scale(0.97)` + sem delay

### Borders
- Padrão: `1px solid rgba(255,255,255,0.08)` (dark) ou `1px solid rgba(0,0,0,0.08)` (light)
- Foco: `2px solid #D4182A`

### Shadows
- Card sutil: `0 2px 12px rgba(0,0,0,0.4)`
- Card hover: `0 8px 32px rgba(212,24,42,0.2)`
- Glow vermelho: `0 0 24px rgba(212,24,42,0.35)`

### Corner Radius
- Botões: `6px`
- Cards: `12px`
- Badges/Tags: `4px` ou `9999px` (pill)
- Avatares: `50%`

### Iconografia
Veja seção ICONOGRAPHY abaixo.

### Imagery
- Fotos de produto: fundo branco/cinza neutro, produto centralizado
- Lifestyle: street photography, tons quentes, grain sutil
- Ilustrações: estilo anime/manga como no logo

---

## ICONOGRAPHY

A Stef Vision usa **Lucide Icons** via CDN como sistema de ícones principal. Lucide oferece ícones de linha fina (stroke) consistentes com a estética clean.

```html
<!-- CDN -->
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
```

Ícones comuns usados:
- `shopping-bag`, `shopping-cart` — sacola de compras
- `heart` — favoritos/wishlist
- `search` — busca
- `menu` — menu mobile
- `user` — conta
- `package` — pedidos
- `star` — avaliações
- `tag` — promoções
- `truck` — frete
- `x` — fechar modal

**Tamanhos**: 16px (inline), 20px (padrão), 24px (destaque)
**Stroke width**: 1.5px padrão
**Emoji**: apenas em contextos informais, nunca como substituição de ícone UI

---

## Files Index

```
/
├── README.md                    ← este arquivo
├── SKILL.md                     ← instruções para agents
├── colors_and_type.css          ← tokens CSS (cores, tipografia, spacing)
├── assets/
│   └── logo.png                 ← logo oficial Stef Vision
├── preview/
│   ├── colors-brand.html        ← paleta principal
│   ├── colors-semantic.html     ← cores semânticas/neutras
│   ├── typography-display.html  ← display type specimens
│   ├── typography-body.html     ← body/UI type specimens
│   ├── spacing-tokens.html      ← spacing + border-radius tokens
│   ├── shadows-borders.html     ← shadow system
│   ├── button-states.html       ← botões (variantes e estados)
│   ├── form-inputs.html         ← inputs e selects
│   ├── cards-product.html       ← product card component
│   ├── badges-tags.html         ← badges, tags, labels
│   ├── nav-header.html          ← header/nav component
│   └── logo-brand.html          ← logo e brand assets
└── ui_kits/
    └── website/
        ├── README.md
        └── index.html           ← loja online completa (protótipo)
```
