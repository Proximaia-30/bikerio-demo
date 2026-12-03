# Bike Rio, demo de site (Próxima IA)

Demo criada pela Próxima IA para a Bike Rio. Página estática (HTML, CSS e JS em `index.html`), publicada no GitHub Pages.

URL: https://proximaia-30.github.io/bikerio-demo/

## Proposta
Mobilidade elétrica no Rio: abertura animada, palco V8 PRO controlado pela rolagem, catálogo com giro 360° (Street Goo, A9, K-May, Santa Monica, Big Sur, Tank), lojas, serviços e contato por WhatsApp. Preço sempre "sob consulta".

## Fontes
- Instagram oficial: https://www.instagram.com/bikeriomobilidade/ (modelos, especificações, endereços, WhatsApp)
- Especificações são as publicadas pela loja no Instagram; nenhum preço de reel é exibido.
- Imagens 360 dos modelos: reconstruídas no Google Flow a partir de quadros de reels e fotos da loja, conferidas contra as referências. Modelos sem referência confiável (V29 PRO, C3, G21, X13) ficaram fora do catálogo.
- Referências de design (21st.dev): ver `docs/21stdev.md`.

## Desenvolver e testar
Sem build. Servir localmente: `python3 -m http.server 8123` e abrir em 390x844 e 375x667. Testes: Playwright (ver `tests/`).

## Publicar
Merge na `main` publica pelo GitHub Pages (cerca de 1 minuto). Incrementar `?v=N` nos links ao testar cache.

## SEO e verificação (3/12/2026)
Demo com `noindex` de propósito. Open Graph 1200x630 (`img/og-bikerio-v3.jpg`, 57 KB, com `og:image:alt`). Schema `BikeStore` com endereços publicados pela loja.
- validator.schema.org: 0 erros, 0 avisos.
- Rich Results: dados estruturados válidos (empresa local); o teste do URL ao vivo não rastreia por causa do `noindex`.
- Ahrefs Webmaster Tools (projeto "Bike Rio demo"): Health Score 100, 0 erros; avisos esperados de noindex/nofollow e redirect http para https.
- Lighthouse (live): desempenho 88, acessibilidade 98, boas práticas 100, SEO 66 (só pelo `noindex`), CLS 0,23 (correção pendente de OK).
- Card OG: tags e imagem conferidas; preview no WhatsApp Web automatizado não renderiza, conferir pelo celular.
