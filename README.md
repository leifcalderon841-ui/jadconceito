# conceitojad acessórios — landing page

Protótipo da landing page da **conceitojad acessórios**, semijoias banhadas a ouro e prata e aço inox, de João Pessoa (PB). Instagram: [@conceitojad](https://www.instagram.com/conceitojad).

> Protótipo para apresentação ao cliente. Os valores dos produtos são de exemplo.

## O que tem

- Conjunto Gota em 3D (three.js) que acompanha a rolagem e gira ao arrastar
- Ondas animadas no topo e na seção Luz de Dezembro
- Slider de destaques com fotos reais dos produtos
- Catálogo com filtro por categoria (Conjuntos, Brincos, Colares, Anéis, Braceletes)
- Escolha da pedra (Rubi, Safira, Esmeralda, Lilás) e pedido pelo Instagram
- Visual claro fixo em todos os aparelhos, responsivo e com respeito a "reduzir movimento"

## Estrutura

```
index.html        página completa (HTML, CSS e JS)
img/logo*.png     logo (claro e escuro)
img/mono*.png     monograma CJ (claro e escuro, também usado como favicon)
img/p/*.webp      fotos dos produtos
```

Sem build e sem dependências locais. A fonte Jost vem do Google Fonts e o three.js r128 vem do cdnjs.

## Ver localmente

Abra `index.html` no navegador, ou rode um servidor simples na pasta:

```
python -m http.server 8000
```

e acesse http://localhost:8000.

## Publicar no GitHub Pages

1. Crie um repositório vazio no GitHub (sem README).
2. Na pasta do projeto:
   ```
   git remote add origin https://github.com/SEU-USUARIO/conceitojad.git
   git push -u origin main
   ```
3. No GitHub: **Settings → Pages → Source: Deploy from a branch → main / (root)**.
4. O site fica em `https://SEU-USUARIO.github.io/conceitojad/`.

## Pendências

- Preços reais dos produtos
- Link de WhatsApp ou pagamento para pedidos
- Confirmar o atendimento presencial em João Pessoa
