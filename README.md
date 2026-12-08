# MarraSite — Portfólio Pessoal

Portfólio pessoal do **Victor Marra**, desenvolvido com **HTML, CSS e JavaScript puro**. O projeto foi remasterizado com foco em visual moderno, responsividade, acessibilidade e publicação gratuita no **Render** como site estático.

## ✨ Visão geral

O site apresenta:
- Página inicial com apresentação pessoal e destaques
- Página **Sobre mim** com informações e objetivos
- Página de **Projetos** com trabalhos e estudos
- Página de **Hobbies**
- Página de **Gostos pessoais** (jogos, MMA e animes)
- **Galeria** de imagens
- Página de **Contato** com links diretos e formulário via `mailto`
- Seção de **tecnologias** com ícones oficiais

## 🛠️ Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript (Vanilla)
- Git & GitHub
- [Devicon](https://devicon.dev/) (ícones das tecnologias)

## 📁 Estrutura do projeto

```text
.
├── css/
│   └── style.css          # Estilos globais, layout e responsividade
├── img/                   # Imagens do site e prévias de projetos
├── js/
│   └── main.js            # Menu mobile, animações, scroll e formulário
├── index.html             # Página inicial
├── sobre.html             # Sobre mim
├── projetos.html          # Projetos
├── hobbies.html           # Hobbies
├── gostos.html            # Gostos pessoais
├── galeria.html           # Galeria
├── contato.html           # Contato
├── favicon.svg            # Ícone do site
├── render.yaml            # Configuração de deploy no Render (Static Site)
├── robots.txt             # Diretrizes para crawlers
├── sitemap.xml            # Sitemap para SEO
└── README.md
```

## ▶️ Como executar localmente

Por ser um site estático, você pode abrir o `index.html` diretamente no navegador. Para uma experiência mais fiel (recomendada), use um servidor local:

### Opção 1 — Python
```bash
python -m http.server 8000
```
Depois acesse: `http://localhost:8000`

### Opção 2 — VS Code (Live Server)
Abra a pasta do projeto e use a extensão **Live Server**.

## 🚀 Deploy no Render (Static Site)

Este projeto está preparado para hospedagem gratuita no **Render** como **Static Site** (sem Node.js).

### Configuração recomendada

- **Type:** Static Site
- **Branch:** `main`
- **Root Directory:** *(deixar em branco / raiz do projeto)*
- **Build Command:** `echo "Build concluido"`
- **Publish Directory:** `.`

O arquivo [`render.yaml`](./render.yaml) já está incluído no repositório com essa configuração.

> **Nota:** Após a publicação, atualize a URL final do site em `robots.txt` e `sitemap.xml` (substitua `https://marrasite-personal-portfolio.onrender.com` pelo domínio real do Render, se for diferente).

## ✅ Melhorias aplicadas na remasterização

- Novo design visual moderno com identidade consistente
- Layout totalmente responsivo (desktop, tablet e mobile)
- Navegação fixa com menu mobile acessível
- Animações suaves de entrada (com respeito a `prefers-reduced-motion`)
- Seção de tecnologias com ícones oficiais
- Correção de encoding, links e estrutura HTML
- Otimização de imagens pesadas
- SEO básico (meta tags, Open Graph, sitemap, robots)
- Favicon, botão de voltar ao topo e melhorias de acessibilidade
- Preparação para deploy no Render sem dependência de Node.js

## 📬 Contato

- GitHub: [github.com/marravictor](https://github.com/marravictor)
- LinkedIn: [Victor Marra](https://www.linkedin.com/in/victor-marra-11ab88402/)
- E-mail: [marravictor6@gmail.com](mailto:marravictor6@gmail.com)

## 📄 Licença

Projeto pessoal de portfólio. Conteúdo e imagens pessoais pertencem ao autor.
