# SUDRA Technologies — Guia de Marca (versão texto)

Versão em texto de `SUDRA-Guia-de-Marca.pdf` (v1.0 · 2026), para leitura por pessoas e por IAs.
Em caso de divergência, vale o PDF. Marca: **SUDRA Technologies, by SudreScodeS**.

## 1. Marca

- Composição: símbolo (anel aberto com gema dourada no vão) + wordmark em duas linhas ("SUDRA" / "TECHNOLOGIES"). O símbolo funciona isolado; o lockup horizontal é a aplicação padrão.
- Construção do símbolo: raio do anel R = 23 u; traço 9,5 u (0,41 R); abertura de 72° centrada na base; terminações arredondadas; gema com raio 6,7 u, centro a 0,74 R.
- Área de respiro: margem livre igual à altura do "S" do wordmark (só símbolo: raio do anel).
- Tamanho mínimo: símbolo 24 px de altura (impresso 8 mm); lockup 120 px de largura (35 mm).
- Usos incorretos: alterar cores do símbolo ou aplicar gradientes; distorcer, rotacionar ou inclinar; trocar a fonte do wordmark; usar o bordô do modo claro sobre fundo escuro (e vice-versa); lockup sobre foto sem máscara de contraste; sombra, contorno ou efeitos.
- Arquivos: `brand/svg/sudra-lockup-claro.svg`, `sudra-lockup-escuro.svg`, `sudra-icone-claro.svg`, `sudra-icone-escuro.svg`. Prefira SVG; PNG só onde SVG não for aceito (assinatura de e-mail, redes sociais, favicons legados).

## 2. Cores primárias

| Nome | Hex | Uso |
| --- | --- | --- |
| Bordô Sudra | `#6C273A` | Tinta principal no modo claro: logo, botões, links, títulos |
| Dourado Sudra | `#C3914B` | Acento no modo claro: gema, detalhes, ícones |
| Bordô Claro | `#BB4465` | Tinta principal no modo escuro (mesmo matiz, mais luminoso) |
| Dourado Claro | `#CCA266` | Acento no modo escuro |

- O bordô aparece nos dois modos; no escuro é clareado, nunca substituído por branco.
- Dourado nunca é cor de texto corrido. `#C3914B` tem 2,81:1 sobre branco (insuficiente). Para texto/ícone dourado em fundo claro use `#92682D` (4,95:1). Em fundo escuro `#CCA266` tem 7,82:1.

## 3. Escalas tonais

- Bordô: 50 `#F8F4F5` · 100 `#F1E7EA` · 200 `#E7CED4` · 300 `#D9A3B2` · 400 `#BB4465` · 500 `#6C273A` · 600 `#5E1F31` · 700 `#4A1927` · 800 `#37131D` · 900 `#260D14`
- Dourado: 50 `#F7F4F0` · 100 `#EDE8E0` · 200 `#E5D3BB` · 300 `#D5B993` · 400 `#CCA266` · 500 `#C3914B` · 600 `#B27E37` · 700 `#92682D` · 800 `#755324` · 900 `#5C411C`
- Neutro quente: 0 `#FFFFFF` · 50 `#FAF8F7` · 100 `#F2F0F1` · 200 `#E7E2E3` · 300 `#D1C7CA` · 400 `#AA9A9E` · 500 `#806B70` · 600 `#5A4B4F` · 700 `#3F3437` · 800 `#2B2426` · 900 `#16131A`
- Como usar: 50–200 fundos/badges/linhas; 300–400 bordas ativas, foco e tinta da marca no escuro; 500 cor da marca; 600–700 hover/pressed e texto sobre fundo claro; 800–900 fundos institucionais escuros.

## 4. Tokens — modo claro (contraste contra `#FAF8F7`)

| Token | Hex | Uso | Contraste |
| --- | --- | --- | --- |
| bg-base | `#FAF8F7` | Fundo da página | |
| bg-surface | `#FFFFFF` | Cartões, modais, tabelas | |
| bg-subtle | `#F8F4F5` | Seções destacadas, hover de linha | |
| border | `#E7E2E3` | Bordas e divisores | |
| border-strong | `#D1C7CA` | Inputs e bordas ativas | |
| text-primary | `#16131A` | Títulos e texto corrido | 17,4:1 |
| text-secondary | `#806B70` | Legendas e apoio | 4,7:1 |
| brand | `#6C273A` | Marca, botão primário, link | 10,0:1 |
| brand-hover | `#5E1F31` | Hover do botão primário | 11,6:1 |
| brand-pressed | `#4A1927` | Pressionado | 13,6:1 |
| brand-on | `#FFFFFF` | Texto sobre o bordô | 10,6:1 |
| focus-ring | `#BB4465` | Anel de foco (2 px) | 4,8:1 |
| accent | `#C3914B` | Gema, ícones, realces | gráfico |
| accent-text | `#92682D` | Texto/ícone dourado | 4,7:1 |

Estado (fora da identidade; não usar bordô para erro nem dourado para aviso): sucesso `#1E7A5A`, aviso `#A96A12`, erro `#B32424`, info `#2A5CA8`.

## 5. Tokens — modo escuro (contraste contra `#16131A`)

| Token | Hex | Uso | Contraste |
| --- | --- | --- | --- |
| bg-base | `#16131A` | Fundo da página | |
| bg-surface | `#1F1A22` | Cartões, modais, tabelas | |
| bg-elevated | `#2A232D` | Popovers, hover de linha | |
| border | `#3A313E` | Bordas e divisores | |
| border-strong | `#4E434F` | Inputs e bordas ativas | |
| text-primary | `#F5F0F2` | Títulos e texto corrido | 16,3:1 |
| text-secondary | `#B3A7AC` | Legendas e apoio | 7,9:1 |
| brand | `#BB4465` | Marca, botão primário | 3,6:1 |
| brand-hover | `#C9587A` | Hover do botão primário | 4,5:1 |
| brand-pressed | `#A63A57` | Pressionado | 2,9:1 |
| brand-text | `#D9A3B2` | Link e texto bordô pequeno | 8,6:1 |
| brand-on | `#FFFFFF` | Texto sobre o bordô | 5,1:1 |
| focus-ring | `#D9A3B2` | Anel de foco (2 px) | 8,6:1 |
| accent | `#CCA266` | Gema, ícones, realces | 7,8:1 |

Estado: sucesso `#4FBF95`, aviso `#E0A54A`, erro `#E76A6A`, info `#6FA4E8`.

## 6. Tipografia

- Família primária: **Work Sans** (marca, títulos, interface, texto corrido). Pesos 400, 500, 600, 700, 800.
- Família de apoio: **JetBrains Mono** (valores monetários, IDs, SKUs, datas em tabela, código). Pesos 400, 500, 700. Nenhuma outra fonte deve ser adicionada.
- Pesos: 400 texto corrido · 500 rótulos/navegação · 600 subtítulos, botões, "TECHNOLOGIES", overlines · 700 títulos, números de destaque, "SUDRA" · 800 uso pontual em peças grandes.

| Estilo | Tamanho / entrelinha | Peso | Tracking |
| --- | --- | --- | --- |
| Display | 48 / 54 px | 700 | -0,025 em |
| H1 | 36 / 42 px | 700 | -0,02 em |
| H2 | 28 / 34 px | 600 | -0,015 em |
| H3 | 20 / 28 px | 600 | -0,01 em |
| Corpo grande | 18 / 30 px | 400 | 0 |
| Corpo | 16 / 26 px | 400 | 0 |
| Corpo pequeno | 14 / 22 px | 400 | 0 |
| Rótulo | 13 / 18 px | 500 | +0,02 em |
| Overline | 11 / 14 px | 600 | +0,20 em, caixa alta |
| Numérico (mono) | 15 / 22 px | 500 | 0, tabular-nums |

## 7. Texto corrido

Linha de 60–75 caracteres (~34 rem); entrelinha 1,6 no corpo e 1,25 nos títulos; 0,9 em entre parágrafos (sem recuo); sempre alinhado à esquerda; `text-primary` no corpo e `text-secondary` em apoio; ênfase em 600 (itálico só para títulos de obras e termos estrangeiros); links em `brand` + sublinhado com offset de 2 px (nunca só cor); listas com marcador bordô e recuo de 1,2 em; caixa alta só em overlines e rótulos curtos; números tabulares (mono) em tabelas, preços e relatórios.

## 8. Componentes

- **Botões**: altura 40 px (36 compacto, 48 no herói); raio 5 px; padding 0 20 px; Work Sans 600, 15 px. Primário = `brand` / `brand-on` (um por tela); secundário = borda `brand`; terciário = texto `brand` sem fundo; desabilitado = `border` / `text-secondary`. Hover `brand-hover` + sombra `0 2px 8px rgba(108,39,58,.18)` em 120 ms; pressed `brand-pressed`, sem sombra, `translateY(1px)`; foco com outline 2 px `focus-ring` e offset 2 px, nunca removido.
- **Cards**: fundo `bg-surface`; borda 1 px `border`; raio 5 px; padding 24 px; sem sombra em repouso; hover com borda `brand` e sombra a 6%; destaque com filete dourado de 3 px.
- **Campos**: repouso com `border-strong`; foco com `brand` + `focus-ring`. Etiquetas com fundo 50/200 e texto 500/900.

## 9. Tokens em código

```css
:root {
  --font-sans: "Work Sans", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
  --radius: 5px;
  --sudra-bordo: #6C273A;
  --sudra-dourado: #C3914B;
  --bg-base: #FAF8F7; --bg-surface: #FFFFFF;
  --bg-subtle: #F8F4F5; --border: #E7E2E3;
  --border-strong: #D1C7CA;
  --text-primary: #16131A; --text-secondary: #806B70;
  --brand: #6C273A; --brand-hover: #5E1F31;
  --brand-pressed: #4A1927; --brand-on: #FFFFFF;
  --focus-ring: #BB4465;
  --accent: #C3914B; --accent-text: #92682D;
  --success: #1E7A5A; --warning: #A96A12;
  --danger: #B32424; --info: #2A5CA8;
}
[data-theme="dark"] {
  --bg-base: #16131A; --bg-surface: #1F1A22;
  --bg-subtle: #2A232D; --border: #3A313E;
  --border-strong: #4E434F;
  --text-primary: #F5F0F2; --text-secondary: #B3A7AC;
  --brand: #BB4465; --brand-hover: #C9587A;
  --brand-pressed: #A63A57; --brand-on: #FFFFFF;
  --brand-text: #D9A3B2; --focus-ring: #D9A3B2;
  --accent: #CCA266; --accent-text: #CCA266;
  --success: #4FBF95; --warning: #E0A54A;
  --danger: #E76A6A; --info: #6FA4E8;
}
```

Fontes: `https://fonts.googleapis.com/css2?family=Work+Sans:wght@400..800&family=JetBrains+Mono:wght@400;500;700&display=swap`
