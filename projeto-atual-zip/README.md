# Portfólio — Juan Lopes Silvério

Portfólio estático, rápido e sem dependências, pensado para apresentar Juan Lopes como desenvolvedor Full Stack em formação. A interface é moderna e animada: fundo com gradientes em movimento, header de vidro flutuante, cards com brilho que segue o mouse, linha do tempo que se desenha ao rolar, contadores, marquee de tecnologias e botão para copiar o e-mail. Todas as animações respeitam `prefers-reduced-motion`.

## Stack e arquitetura

- HTML5 semântico
- CSS moderno (variáveis, grid, `backdrop-filter`, `mask` e `prefers-reduced-motion`), tudo em um único `styles.css`
- JavaScript puro (sem bibliotecas) para menu mobile, animações de entrada, digitação, contadores, spotlight, inclinação 3D e progresso de rolagem

Não há framework nem etapa de build. Isso mantém o carregamento enxuto e torna a publicação no GitHub Pages, Vercel ou Netlify direta.

## Executar localmente

Abra `dist/index.html` no navegador, ou sirva a pasta para uma experiência mais próxima da produção:

```powershell
cd dist
python -m http.server 8080
```

Depois, acesse `http://localhost:8080`.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie estes arquivos.
2. No repositório, abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**.
4. Selecione a branch `main` e a pasta `/dist`.
5. Salve. O GitHub mostrará a URL pública após o deploy.

Para publicar uma atualização, faça commit e push das mudanças; o Pages republicará o site automaticamente. Em Vercel ou Netlify, importe o repositório e informe `dist` como diretório de publicação, sem comando de build.

## Manutenção de conteúdo

- **Foto de apresentação:** substitua `dist/assets/juan-lopes.png` por uma imagem quadrada de pelo menos 800×800 px (a atual tem 200×200 e fica serrilhada em telas grandes), mantendo o mesmo nome.
- **Frases que alternam no topo:** edite o array `phrases` em `dist/script.js`.
- **Projetos:** edite o bloco `#projetos` em `dist/index.html` (copie o `<article class="project card">` para adicionar outro); atualize texto, tecnologias e links oficiais conforme forem consolidados. Só acrescente funcionalidades que estejam documentadas no repositório correspondente.
- **Experiência e formação:** os itens ficam em `#trajetoria`. Acrescente datas e responsabilidades apenas quando confirmadas.
- **Contato:** os links centralizados no topo e no rodapé apontam para LinkedIn e GitHub. Adicione o e-mail somente após confirmar o endereço.
- **Currículo:** coloque o PDF em `dist/assets/curriculo-juan-lopes.pdf`, altere o link do link `data-cv-link` e remova o atributo `aria-disabled`.
- **Identidade visual:** cores (`--violet`, `--coral`, `--bg`), tipografia e raios ficam nas variáveis `:root` no início de `dist/styles.css`.

## Checklist antes de publicar

- [ ] Confirmar todos os links externos e os repositórios dos projetos.
- [ ] Incluir currículo PDF e habilitar o botão, se desejado.
- [ ] Substituir os campos marcados como editáveis por dados profissionais confirmados.
- [ ] Testar o menu em tela pequena e a navegação por teclado (`Tab`).
- [ ] Testar em Chrome, Firefox e em um celular.
- [ ] Revisar título, descrição e imagem de compartilhamento quando houver uma imagem própria.

## Domínio próprio no futuro

Quando houver um domínio, adicione-o em **Settings → Pages → Custom domain** (GitHub Pages) ou nas configurações do projeto na Vercel/Netlify. O código não precisa mudar; será necessário apenas configurar o DNS indicado pela plataforma.

