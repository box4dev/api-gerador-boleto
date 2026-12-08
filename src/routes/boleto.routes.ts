import { createRoute, OpenAPIHono, z } from '@hono/zod-openapi';
import { BoletoService } from '../services/boleto.service.ts';
import { gerarBoletoSchema } from '../validators/boleto.validator.ts';

const router = new OpenAPIHono();
const boletoService = new BoletoService();

/**
 * Schema da resposta alinhado ao contrato BoletoJsonOutput do @box4dev/gerador-boleto v2
 */
const boletoResponseSchema = z
  .object({
    banco: z.enum(['bradesco', 'santander', 'caixa', 'itau']),
    codigoBanco: z.string(),
    codigoBarras: z.string(),
    linhaDigitavel: z.string(),
    dataEmissao: z.string(),
    dataVencimento: z.string(),
    valorDocumento: z.union([z.number(), z.string()]),
    nossoNumero: z.union([z.number(), z.string()]),
    nossoNumeroDv: z.number(),
    agencia: z.union([z.number(), z.string()]),
    codigoCedente: z.union([z.number(), z.string()]),
    carteira: z.union([z.number(), z.string()]),
    localPagamento: z.string(),
    instrucoesPagamento: z.string(),
  })
  .catchall(z.union([z.string(), z.number(), z.boolean(), z.null()]).optional());

const errorResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
});

const generateRoute = createRoute({
  method: 'post',
  path: '/generate',
  summary: 'Gera dados de um boleto',
  description:
    'Cria linha digitável e código de barras baseado nos parâmetros fornecidos ou gera dados aleatórios.',
  request: {
    body: {
      content: {
        'application/json': {
          schema: gerarBoletoSchema,
          example: {
            banco: 'itau',
            dataEmissao: '2026-05-14',
            dataVencimento: '2026-05-21',
            valorDocumento: 10000,
            nossoNumero: '123456789',
            agencia: '1234',
            codigoCedente: '12345',
            carteira: '175',
          },
        },
      },
    },
  },
  responses: {
    200: {
      content: {
        'application/json': {
          schema: boletoResponseSchema,
          example: {
            codigoBarras: '34191592000000100001000123456789017500000000000',
            linhaDigitavel: '34191.00012 00000.10001 01234.567890 1 75100000000000',
            banco: 'itau',
            codigoBanco: '341',
            dataEmissao: '2026-05-14',
            dataVencimento: '2026-05-21',
            valorDocumento: 10000,
          },
        },
      },
      description: 'Boleto gerado com sucesso',
    },
    400: {
      content: {
        'application/json': {
          schema: errorResponseSchema,
        },
      },
      description: 'Parâmetros inválidos ou JSON malformado',
    },
    413: {
      content: {
        'application/json': {
          schema: errorResponseSchema,
        },
      },
      description: 'Corpo da requisição excede o limite máximo permitido (16 KB)',
    },
  },
});

/**
 * Implementação da rota utilizando o contrato OpenAPI
 */
router.openapi(generateRoute, (c) => {
  const validatedParams = c.req.valid('json');
  const boletoData = boletoService.generateBoleto(validatedParams);
  return c.json(boletoData, 200);
});

export default router;
