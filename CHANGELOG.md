# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/),
e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [2.0.0] - 2026-12-08

### Breaking Changes
- Requisito mínimo de runtime atualizado para **Node.js `>=24.0.0`** e **pnpm `^12.26.0`**.
- Atualizado `@box4dev/gerador-boleto` de `1.0.1` para `2.0.0`.
- Atualizado `zod` de v3 para **v4** (`4.6.7`) e `@hono/node-server` de v1 para **v2** (`2.1.11`).
- Validação de payload mais estrita: adicionados limites máximos (`.max()`) nos campos de entrada e limite de **16 KB** no corpo da requisição (`413 Payload Too Large`).
- Interface de documentação migrada de Swagger UI (`/swagger`) para **Scalar API Reference** em `/docs` (mantendo redirecionamento `301` de `/swagger` para `/docs`).

### Added
- Endpoint `GET /health` para verificação de disponibilidade da API.
- Middlewares de segurança `secureHeaders()` e `bodyLimit` (16 KB) aplicados às rotas `/api/*`.
- Script `typecheck` (`tsc --noEmit`) adicionado ao `package.json` e ao workflow de CI.
- Documentação OpenAPI gerada automaticamente via `OpenAPIHono` (`app.doc('/openapi.json', ...)`), com exemplos e documentação das respostas `400` e `413`.
- Testes E2E cobrindo `GET /health`, `GET /docs`, redirect `301` em `/swagger`, `bodyLimit` (`413`) e headers de segurança.

### Changed
- Substituído `tsup` por **`tsdown`** (`0.23.8`) e atualizado `typescript` para **v7** (`7.0.2`).
- Adotada execução nativa de TypeScript no Node 24 (`dev` e `test*`), eliminando a dependência `tsx`.
- Scripts `dev` e `start` atualizados para `--env-file-if-exists=.env`.
- Contrato `boletoResponseSchema` alinhado ao `BoletoJsonOutput` do `@box4dev/gerador-boleto` v2, removendo o cast `as BoletoResponse`.
- Biome atualizado para `2.6.10` e expandido para verificar `src/` e `test/`.
- `compatibility_date` do Cloudflare Workers atualizada para `2026-12-01` em `wrangler.toml`.
- Atualizados `README.md`, workflows do GitHub Actions e templates em `.github/`.

### Removed
- Removidas as dependências `tsx`, `tsup`, `zod-to-json-schema` e `@hono/swagger-ui`.
- Removido o controller legado de Express (`src/controllers/boleto.controller.ts`), o `openapi.json` estático da raiz e testes E2E duplicados.

### Fixed
- Corrigido o nome do diretório de testes E2E (`test/e2d/` → `test/e2e/`), restaurando o script `pnpm test:e2e`.
- Corrigido formato de datas nos exemplos de `curl` do `README.md` (`YYYY-MM-DD`).

## [1.0.0] - 2026-05-14

### Added
- Primeira versão estável da API Gerador de Boletos com Hono, `@hono/zod-openapi` e `@box4dev/gerador-boleto` v1.
- Endpoint `POST /api/boleto/generate` com suporte a Bradesco, Caixa, Itaú e Santander.
- Documentação OpenAPI (`/openapi.json`) e suporte a Node.js e Cloudflare Workers.

[2.0.0]: https://github.com/box4dev/api-gerador-boleto/releases/tag/v2.0.0
[1.0.0]: https://github.com/box4dev/api-gerador-boleto/releases/tag/v1.0.0
