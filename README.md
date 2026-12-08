# SUDRA

Site institucional estático da **SUDRA Technologies**: apresentação, trabalhos em screenshots, preços. **PT / EN** (em EN os preços aparecem em USD).

Sem build. Abra `index.html` no navegador ou sirva a pasta:

```bash
npx serve .
```

## Estrutura

```
index.html
css/styles.css      # tokens do Guia de Marca SUDRA
js/i18n.js           # strings PT/EN + locale + tema
js/main.js           # slides, carrosséis, preços, contato
brand/               # guia (PDF + BRAND.md) + SVGs oficiais
assets/              # logos SUDRA, screenshots, favicon
```

## Marca

- Lockup: `assets/sudra-lockup-light.svg` / `sudra-lockup-dark.svg`
- Ícone: `assets/sudra-icon-light.svg` / `sudra-icon-dark.svg`
- Guia: `brand/SUDRA-Guia-de-Marca.pdf` (PDF) e `brand/BRAND.md` (versão em texto, para IAs e leitura rápida)
- Tipografia: Work Sans + JetBrains Mono
- Contato: `contato@sudra.com.br`

## Seções

Sobre · O que fazemos · Ideais · Trabalhos (carrosséis) · Outros projetos · Preços · Contato

## Projetos → carrosséis

| Projeto | Seção |
| --- | --- |
| Elitium-Site, Clínica Vida Plena, PlanAI landing | **Sites** |
| BasiquinhoBurguer | **Pedidos** |
| Elitium-ERP | **ERP** |
| GeSis Agenda / AgSys | **Agendamento** |
| PlanAI (app) | **Personalizado** |

## Outros projetos

Cards sem screenshot (apptabs, Logo Replacer Pro, Estoque, Ezra, Farol, EcoLife, Checkmate-Defense; os de código privado apontam para o repo `-showcase`) na seção `#more` do `index.html`; textos em `js/i18n.js` (`more.*`).
