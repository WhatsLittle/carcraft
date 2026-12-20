# CarCraft | Oficina Mecânica

Landing page de uma oficina mecânica fictícia, com foco em acessibilidade, desempenho e SEO.

**Veja o site no ar:** [carcraft.little8.com.br](https://carcraft.little8.com.br)

<p align="center">
  <img src="docs/preview-desktop.jpg" alt="Página inicial do CarCraft no computador" width="72%" />
  &nbsp;&nbsp;&nbsp;
  <img src="docs/preview-mobile.jpg" alt="Página inicial do CarCraft no celular" width="20.8%" />
</p>

---

## Sobre o projeto

O CarCraft é a landing page de uma oficina mecânica fictícia. Ele começou como um projeto antigo meu, feito para o portfólio, e o resultado visual me chamou atenção o suficiente para eu querer aproveitá-lo. Mas, para isso, ele precisava de um refinamento que o colocasse nos parâmetros de um site profissional.

Em vez de reescrever tudo de uma vez, revisei o código por etapas, uma melhoria por commit, para entender o porquê de cada mudança.

---

## O que eu melhorei

### Acessibilidade
- Adicionei o atalho "Pular para o conteúdo", para quem navega pelo teclado.
- Deixei visível onde o foco está ao navegar com a tecla Tab.
- O site respeita quem prefere menos movimento na tela: animações e contadores param.
- O carrossel de avaliações ganhou botão de pausa e controles com nomes para leitores de tela.
- As imagens ganharam textos alternativos que descrevem o que aparece em cada foto.
- Os links que abrem em nova aba avisam isso a quem usa leitor de tela.

### Funciona mesmo sem JavaScript
- Todas as seções aparecem, mesmo se o JavaScript falhar.
- As perguntas frequentes e os botões do WhatsApp funcionam só com HTML.
- Removi mais de 100 linhas de código que não eram mais necessárias.

### Desempenho
- As imagens carregam só quando aparecem na tela e vêm no tamanho certo.
- A foto principal carrega primeiro, e as fontes foram reduzidas ao necessário.

### Busca e compartilhamento
- Descrição para o Google e prévia com foto ao compartilhar o link.
- Ícone na aba do navegador, mapa do site e página de erro 404 personalizada.
- Publicação em domínio próprio, com HTTPS.
- Site cadastrado no Google Search Console, com o mapa do site enviado.

### Conteúdo e cuidado com direitos
- Rodapé com endereço, horário e contato.
- Aviso de que é um projeto de demonstração.
- Fotos trocadas por versões de uso livre, e ícones nas cores permitidas pelas marcas.

---

## Resultados

Medições com o Lighthouse, ferramenta do Google que avalia a qualidade de sites, na versão para celular.

### Antes e depois das melhorias (medido no meu computador)

| Critério | Antes | Depois |
|---|---|---|
| Desempenho | 89 | 99 |
| SEO | 91 | 100 |
| Tempo até a imagem principal aparecer (LCP) | 3,7 s | 1,8 s |

### Site publicado

| Desempenho | Acessibilidade | Boas práticas | SEO |
|---|---|---|---|
| 92 | 100 | 100 | 100 |

No site publicado, os arquivos chegam pela internet, e o Lighthouse simula um celular com conexão 4G. Por isso o desempenho é menor que no computador.

---

## O que eu aprendi

- Os erros mais difíceis são os silenciosos. Um `arial-label` no lugar de `aria-label` não gera nenhum aviso: o navegador só ignora o atributo, e o botão fica sem nome para o leitor de tela. Uma classe buscada como se fosse `id` no JavaScript travou o carrossel inteiro. Aprendi a revisar com calma e a ler as mensagens de erro do console.
- Testar vai além de olhar a tela. Uma página pode parecer certa e ainda ter erros no console ou não funcionar pelo teclado. Testar virou parte do processo: a cada etapa, eu conferia o visual, o teclado, o celular e o console antes do commit.
- Às vezes, a melhoria é tirar código. Troquei o FAQ e os botões do WhatsApp por recursos nativos do HTML e removi um aviso de cookies que não tinha função no site. Saíram mais de 100 linhas de código, e o site ficou mais confiável: o FAQ e os links do WhatsApp continuam funcionando mesmo se o JavaScript falhar.
- Dá para melhorar sem quebrar. Revisando por etapas, o site continuou funcionando a cada commit, e eu conseguia entender exatamente o que cada mudança fazia.

---

## Estrutura

```
carcraft/
├── docs/          → imagens deste README
├── index.html     → página principal
├── og-image.jpg   → imagem do cartão de compartilhamento
├── 404.html       → página de erro
├── style.css      → estilos
├── script.js      → interações (menu, carrossel e contadores)
├── favicon.svg    → ícone da aba
├── robots.txt     → instruções para os buscadores
├── sitemap.xml    → mapa do site
├── CNAME          → domínio próprio no GitHub Pages
└── .prettierrc    → padrão de formatação do código
```

---

## Tecnologias

- **HTML, CSS e JavaScript puros**, sem frameworks
- **CSS Flexbox e Grid** para o layout responsivo
- **Google Fonts** (Montserrat e Open Sans)
- **Ícones em SVG** do Font Awesome
- **Prettier** para padronizar a formatação do código
- **Git e GitHub** para o controle de versões
- **GitHub Pages** para a publicação, com domínio próprio
- **Chrome DevTools e Lighthouse** para testar e medir

---

## Créditos

- **Fotos:** [Unsplash](https://unsplash.com) e [Pexels](https://www.pexels.com), com licenças de uso gratuito. Foto do serviço de Mecânica Geral por Christian Buehner.
- **Ícones:** [Font Awesome](https://fontawesome.com) (licença CC BY 4.0).
- **Fontes:** [Google Fonts](https://fonts.google.com): Montserrat e Open Sans.

> A CarCraft é uma oficina fictícia: endereço e avaliações foram criados para demonstração. Os botões de WhatsApp levam ao contato da Little8.

---

Feito por **Girleide Alves** · [Little8](https://www.instagram.com/little8.works/)
