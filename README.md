# Clima

Aplicação web para consultar as condições meteorológicas atuais de uma cidade. O usuário pesquisa pelo nome do município e visualiza temperatura, umidade, sensação térmica, probabilidade de precipitação, vento e condição do tempo.

Os dados são fornecidos pela API pública [Open-Meteo](https://open-meteo.com/), sem necessidade de chave de API.

**URL após a publicação:** https://aleflaniel.github.io/clima/

## Funcionalidades

- Busca de cidades por nome, usando Enter ou o botão **Buscar**.
- Exibição da temperatura atual, cidade e país, data local e condição meteorológica.
- Indicação de dia ou noite com ícone de sol ou lua.
- Métricas adicionais: umidade, sensação térmica, probabilidade de precipitação e vento.
- Descrição das condições e direção do vento apresentadas em português.
- Estados de carregamento, resultado e busca sem resultado.
- Layout responsivo para desktop e dispositivos móveis.

Se a cidade não for encontrada ou a API não retornar os dados necessários, a interface volta ao estado inicial de busca.

## Tecnologias

- TypeScript
- Vite
- HTML e CSS
- Open-Meteo Geocoding API e Forecast API
- GitHub Actions e GitHub Pages para publicação

## Como utilizar

1. Depois que o deploy estiver concluído, acesse https://aleflaniel.github.io/clima/.
2. Digite o nome de uma cidade no campo de busca.
3. Pressione **Enter** ou clique em **Buscar**.
4. Consulte as condições atuais no card de resultados.

É necessária uma conexão com a internet para consultar os dados da Open-Meteo.

## Executar localmente

### Requisitos

- Node.js 22 ou compatível com a versão atual do Vite.
- npm.

### Instalação e execução

```bash
git clone https://github.com/AlefLaniel/clima.git
cd clima
npm ci
npm run dev
```

O Vite informará o endereço local da aplicação no terminal (normalmente `http://localhost:5173`).

### Build de produção

```bash
npm run build
```

Os arquivos prontos para publicação são gerados no diretório `dist/`. Para servir localmente a build:

```bash
npm run preview
```

## Estrutura do projeto

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml       # Build e publicação no GitHub Pages
├── public/                  # Arquivos públicos, como favicon e ícones
├── src/
│   ├── assets/               # Ícones usados pela interface
│   ├── services/
│   │   └── openMeteo.ts      # Requisições de geocoding e previsão atual
│   ├── types/                # Tipos TypeScript dos dados meteorológicos
│   ├── utils/                # Conversões de condições e direção do vento
│   ├── main.ts               # Inicialização e interação da interface
│   └── style.css             # Estilos e layout responsivo
├── index.html
├── package.json
└── vite.config.ts
```

As chamadas `fetch` à Open-Meteo ficam centralizadas em `src/services/openMeteo.ts`. A busca primeiro localiza a cidade e, em seguida, consulta as condições atuais usando suas coordenadas e fuso horário.

## Publicação no GitHub Pages

O workflow [deploy.yml](.github/workflows/deploy.yml) é acionado quando há um push para a branch `master` ou manualmente pela aba **Actions** do GitHub. Ele instala as dependências, executa `npm run build` e publica o conteúdo de `dist/`.

Para habilitar a publicação no repositório:

1. Acesse **Settings → Pages**.
2. Em **Build and deployment**, selecione **GitHub Actions** como fonte.
3. Envie alterações para `master` ou execute manualmente o workflow **Deploy to GitHub Pages** na aba **Actions**.

A configuração do Vite define `/clima/` como base na build de produção, conforme o caminho do projeto no GitHub Pages.
