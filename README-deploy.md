# Painel do Projeto — publicação no GitHub Pages

## Arquivos (mantenha esta estrutura)

```
painel/                      <- pode ser o nome da pasta/repositório que você quiser
├── index.html               <- o painel
├── manifest.webmanifest     <- dados do app (PWA)
├── sw.js                    <- service worker (offline + instalação)
├── README-deploy.md         <- este arquivo (não precisa subir)
└── icons/
    ├── icon-192.png
    ├── icon-512.png
    ├── icon-512-maskable.png
    ├── apple-touch-icon.png
    └── favicon-48.png
```

Todos os caminhos são **relativos** (`./`, `icons/...`), então funciona tanto na
raiz do site quanto dentro de uma subpasta — não precisa editar nada.

## Como publicar

### Opção A — já uso o repositório `automcacaobot982-cpu.github.io`
1. Crie uma pasta nova dentro do repositório, ex.: `painel-projeto/`.
2. Copie **todos** os arquivos acima para dentro dela (mantendo a subpasta `icons/`).
3. Faça commit e push.
4. Acesse: `https://automcacaobot982-cpu.github.io/painel-projeto/`

> Como cada app fica na sua própria pasta, o `scope`/`sw.js` já não colidem com
> os outros painéis — o service worker só controla esta subpasta.

### Opção B — repositório novo só para este painel
1. Crie um repositório (ex.: `painel-projeto`).
2. Suba os arquivos na raiz.
3. Em **Settings → Pages**, em "Source" escolha a branch `main` e pasta `/root`.
4. Acesse o endereço que o GitHub mostrar (`https://SEU-USUARIO.github.io/painel-projeto/`).

## Pré-requisitos para os dados aparecerem
- As duas planilhas do Google precisam estar como **"Qualquer pessoa com o link pode ver"**
  (Compartilhar → Acesso geral → Qualquer pessoa com o link → Leitor).
- Confirme as colunas:
  - `xml_ml_autorizada`: A = nº da NF · B = data de emissão · Y = valor total da NF
  - `base_meta`: A = período (mm/aaaa) · B = meta (R$)

## Instalar no celular
- **Android (Chrome):** abra o link → botão **"Baixar o App"** ou menu ⋮ → "Instalar app".
- **iPhone (Safari):** abra o link → **Compartilhar** → "Adicionar à Tela de Início".

## Ao publicar uma ATUALIZAÇÃO
Depois de alterar o `index.html` (ou qualquer arquivo), abra o `sw.js` e troque a
versão do cache, ex.: `const CACHE = "painel-mbk-v1";` → `"painel-mbk-v2";`.
Isso força os celulares/navegadores já instalados a baixarem a versão nova.
