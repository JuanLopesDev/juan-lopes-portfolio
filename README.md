# Portfólio — Juan Lopes Silvério

Portfólio profissional estático de Juan Lopes Silvério, desenvolvido com HTML, CSS e JavaScript, sem frameworks ou etapa de build.

## Executar localmente

Abra `index.html` no navegador ou inicie um servidor local na raiz do projeto:

```powershell
python -m http.server 8080
```

Acesse `http://localhost:8080`.

## Publicar no GitHub Pages

1. Acesse **Settings → Pages** no repositório.
2. Em **Build and deployment**, escolha **Deploy from a branch**.
3. Selecione a branch `master` e a pasta `/(root)`.
4. Salve. O GitHub Pages publicará o `index.html` da raiz.

## Estrutura

- `index.html`, `styles.css` e `script.js`: site principal.
- `curriculo.html`: currículo com opção de imprimir ou salvar em PDF.
- `assets/`: imagens utilizadas pelo site.
- `favicon.svg`: ícone da página.

## Atualizar o portfólio

Edite os arquivos diretamente na raiz. O conteúdo dos projetos está na seção `#projetos` em `index.html`; a apresentação visual fica em `styles.css` e as interações em `script.js`.
