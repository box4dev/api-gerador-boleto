# API Gerador Boleto

<p align="center">
  <b>API Gerador de Boleto no padrão FEBRABAN: Linha Digitável e Código de Barras.<br>
  Sem HTML, PDF ou renderização gráfica — apenas dados prontos para JSON.</b>
</p>

<p align="center">Ideal para geração de massa para testes automatizados.</p>

<p align="center">
  <img src="https://img.shields.io/github/actions/workflow/status/box4dev/api-gerador-boleto/ci.yml?style=flat-square" alt="build status" />
</p>


**Utiliza o Pacote NPM:** [@box4dev/gerador-boleto](https://www.npmjs.com/package/@box4dev/gerador-boleto)

## 🚀 Demo & Documentação

A API está disponível publicamente para testes e integração:

- **Documentação Interativa (Swagger UI):** [https://api.box4.dev/swagger](https://api.box4.dev/swagger)
- **Contrato OpenAPI (JSON):** [https://api.box4.dev/openapi.json](https://api.box4.dev/openapi.json)
- **Healthcheck:** `https://api.box4.dev/health`
- **Endpoint de Geração:** `https://api.box4.dev/api/boleto/generate`

## Características
Gera linha digitável e código de barras (44 dígitos) para os bancos:

| Valor       | Descrição         |
| ----------- | ----------------- |
| `bradesco`  | Bradesco (237)    |
| `caixa`     | Caixa SIGCB (104) |
| `itau`      | Itaú (341)        |
| `santander` | Santander (033)   |

## Requisitos

- Node.js **24** ou superior
- pnpm **12** ou superior

## Desenvolvimento Local

```bash
pnpm install
pnpm dev
```

Outros comandos úteis:

```bash
pnpm test          # Testes unitários e E2E com cobertura
pnpm typecheck     # Verificação de tipos (TypeScript)
pnpm biome:ci      # Lint e formatação (Biome)
pnpm build         # Build ESM + declarações de tipo (tsdown)
pnpm exec wrangler dev  # Simulação local no Cloudflare Workers
```



## Exemplos de uso

Todos os campos são opcionais. 
Caso não sejam informados, o banco e os valores de entrada serão escolhidos aleatoriamente


### Sem informar parâmetros

```bash
curl -X POST http://localhost:3000/api/boleto/generate \
     -H "Content-Type: application/json" \
     -d '{}'
```

Exemplo de retorno:

```javascript
/* 
{
  codigoBarras: '03396145000000996689025708991834007174230101',
  linhaDigitavel: '03399.02579 08991.834006 71742.301014 6 14500000099668',
  banco: 'santander',
  codigoBanco: '033-7',
  dataEmissao: '2026-05-13T00:00:00.000Z',
  dataVencimento: '2026-05-18T00:00:00.000Z',
  valorDocumento: 99668,
  nossoNumero: 918340071742,
  nossoNumeroDv: 3,
  agencia: 1674,
  codigoCedente: 257089,
  carteira: '101',
  localPagamento: 'Até o vencimento, preferencialmente no Banco Santander',
  instrucoesPagamento: 'Sr. Caixa, cobrar multa de 2% após o vencimento. Receber até 10 dias após o vencimento.'
} */
```

### Informando apenas o banco

```bash
curl -X POST http://localhost:3000/api/boleto/generate \
     -H "Content-Type: application/json" \
     -d '{"banco": "bradesco"}'
```

```bash
curl -X POST http://localhost:3000/api/boleto/generate \
     -H "Content-Type: application/json" \
     -d '{"banco": "caixa"}'
```

```bash
curl -X POST http://localhost:3000/api/boleto/generate \
     -H "Content-Type: application/json" \
     -d '{"banco": "itau"}'
```

```bash
curl -X POST http://localhost:3000/api/boleto/generate \
     -H "Content-Type: application/json" \
     -d '{"banco": "santander"}'
``` 


### Informando parâmetros úteis para a lógica de boletos

```bash
curl -X POST http://localhost:3000/api/boleto/generate \
     -H "Content-Type: application/json" \
     -d '{"banco": "bradesco", "valorDocumento": 15990, "nossoNumero": "12345678901", "agencia": "1229", "codigoCedente": "0000469", "carteira": "9"}'
``` 

### Informando parâmetros opcionais (qualquer coisa informada será apresentada após a execução)

```bash
curl -X POST http://localhost:3000/api/boleto/generate \
     -H "Content-Type: application/json" \
     -d '{"banco": "caixa", "dataEmissao": "2026-05-13", "dataVencimento": "2026-05-18", "valorDocumento": 88800, "nossoNumero": "12345678987654321", "agencia": "1234", "codigoCedente": "654321", "carteira": "14", "localPagamento": "Local Teste", "numeroDocumento": "999888", "cedente": "Empresa Teste LTDA", "cedenteCnpj": "54811186000198", "instrucoesPagamento": "Instrução Teste", "identificadorEmissao": "4"}'
```

## Contribuição

Contribuições são muito bem-vindas! Sinta-se à vontade para abrir Issues para reportar bugs ou sugerir novas funcionalidades. Para mais detalhes, veja nosso [Guia de Contribuição](https://github.com/box4dev/api-gerador-boleto?tab=contributing-ov-file#readme).

## Licença

Distribuído sob a licença MIT. Veja [Licença](https://github.com/box4dev/api-gerador-boleto?tab=MIT-1-ov-file#readme) para mais informações.

## Segurança

Para reportar vulnerabilidades de segurança, consulte nossa [Política de Segurança](https://github.com/box4dev/api-gerador-boleto?tab=security-ov-file#readme).

<p align="center">
  Feito com ❤️ por <a href="https://box4.dev">box4.dev</a>
</p>
