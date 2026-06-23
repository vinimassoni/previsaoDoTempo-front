## Funcionalidades

- **Busca climática** — pesquise qualquer cidade e veja temperatura atual,
  condição, máxima/mínima e umidade.
- **Previsão de 5 dias** — grade com ícone, descrição e temperaturas de cada
  dia, exibida abaixo do resultado da busca.
- **Favoritos** — adicione/remova cidades favoritas (requer login), com
  destaque visual (tamanho, cor e posição) para a cidade marcada com estrela.
- **Login / Registro** — autenticação via JWT consumindo `/api/user/login` e
  `/api/user/register`.
- **Estado e persistência** — `BehaviorSubject` (RxJS) como fonte única de
  verdade para sessão e favoritos; tudo espelhado no `LocalStorage` para que
  a tela carregue instantaneamente e a sessão sobreviva a um F5.
- **Responsivo** — testado em larguras de celular, tablet e desktop.

## Estrutura do projeto

```
src/app/
├── core/                     # nada de UI aqui — só lógica/infra
│   ├── models/                # interfaces que espelham os DTOs da API .NET
│   ├── services/               # AuthService, TempoService, FavoritosService, ToastService
│   ├── guards/                  # authGuard (protege /favoritos)
│   └── interceptors/             # injeta o JWT em cada requisição
├── features/
│   ├── busca/                 # tela inicial (busca + resultado + 5 dias)
│   ├── favoritos/              # tela de favoritos
│   └── auth/
│       ├── login/
│       └── registro/
└── shared/components/
    ├── header/                 # navegação superior
    ├── icone-clima/             # ícone do clima (OpenWeatherMap + fallback emoji)
    ├── card-previsao/           # card usado na grade de 5 dias
    └── toast/                   # notificações de sucesso/erro
```

## Pré-requisitos

- Node.js 18+ (recomendado: versão LTS suportada pelo Angular 17)
- A API .NET do desafio rodando localmente

## Como rodar

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Confirme a URL da API em `src/environments/environment.development.ts`
   (por padrão, aponta para `https://localhost:8000/api`, que é a porta HTTPS
   do `launchSettings.json` da API). Ajuste se a sua API estiver em outra
   porta/host.

3. Suba a API .NET (no projeto `previsaoDoTempoAllRisk_teste`):

   ```bash
   dotnet run
   ```

4. Suba o front:

   ```bash
   npm start
   ```

5. Acesse `http://localhost:4200`.


## Build de produção

```bash
npm run build
```