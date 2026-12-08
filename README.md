# Meu Site Pessoal — Victor Marra

Site pessoal moderno e responsivo desenvolvido com **HTML5, CSS3 e JavaScript básico** (sem frameworks e sem backend).

## Como executar

1. Baixe ou copie a pasta do projeto.
2. Abra o arquivo `index.html` diretamente no navegador (duplo clique).
3. Não é necessário instalar dependências ou servidor.

## Estrutura do projeto

```text
meu-site-pessoal/
├── index.html        # Página inicial
├── sobre.html        # Sobre mim
├── gostos.html       # Meus gostos
├── hobbies.html      # Hobbies
├── projetos.html     # Projetos
├── galeria.html      # Galeria de imagens
├── contato.html      # Contato
├── css/
│   └── style.css     # Estilos globais (cores, layout, responsivo)
├── js/
│   └── script.js     # Menu mobile, tema, galeria, filtros, topo, ano
└── img/              # Imagens do site (substitua pelas suas)
```

## Como editar

### Trocar seu nome e textos
- Abra os arquivos `.html` e procure por **"Victor Marra"** ou pelos textos de exemplo (ex.: `[Adicionar idade]`, `[Edite aqui]`).
- Os comentários no HTML indicam onde editar dados, cards e seções.

### Alterar cores principais
- Abra `css/style.css` e edite as variáveis no topo do arquivo (`:root`), como `--primary`, `--secondary`, `--bg`, `--text`.

### Substituir imagens
- Coloque suas imagens na pasta `img/` e mantenha os mesmos nomes (`perfil.jpg`, `banner.jpg`, etc.) **ou** atualize o atributo `src` nas tags `<img>` nos arquivos HTML.
- Os arquivos em `img/` são placeholders de exemplo e podem ser substituídos.

### Adicionar novos cards (gostos, hobbies, projetos)
- Copie um bloco `<article class="card"> ... </article>` na página desejada e edite o conteúdo.
- Em `gostos.html`, `hobbies.html` e `projetos.html` há comentários indicando onde copiar.

### Adicionar novos projetos
- Em `projetos.html`, copie um card de projeto e edite: imagem, nome, linguagens, descrição, status e links (Visualizar/GitHub).

### Galeria: novas imagens e categorias
- Em `galeria.html`, copie um `<article class="gallery-item" data-category="...">`.
- Categorias usadas: `jogos`, `projetos`, `hobbies`, `outros` (ou crie novas e adicione botões de filtro).

### Texto sobre imagens (position)
- O site usa contêineres `.media` com `position: relative` e `.media-overlay` com `position: absolute` para exibir texto sobre imagens. Você pode reutilizar esse padrão em qualquer card/imagem.

## Funcionalidades (JavaScript)

- Menu responsivo (hambúrguer) no celular
- Alternância de tema claro/escuro (salvo no `localStorage`, se disponível)
- Botão "Voltar ao topo"
- Galeria com ampliação (lightbox) e filtros por categoria
- Ano automático no rodapé
- Animações suaves respeitando `prefers-reduced-motion`

## Observações

- O formulário de contato é **demonstrativo** (usa `mailto:`) e não possui backend.
- Links de redes sociais são placeholders (`#`) — substitua pelos seus links reais.
- Algumas imagens de placeholder podem estar em formato SVG salvas com extensão `.jpg` para manter os caminhos do projeto; você pode substituí-las por fotos reais quando quiser.
- Teste de responsividade: recomenda-se abrir no navegador e usar o modo responsivo (DevTools) para conferir celular/tablet. Verificação automática completa de layout em todos os dispositivos não foi executada neste ambiente.
