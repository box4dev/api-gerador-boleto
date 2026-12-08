import { OpenAPIHono } from '@hono/zod-openapi';
import { Scalar } from '@scalar/hono-api-reference';
import { bodyLimit } from 'hono/body-limit';
import { HTTPException } from 'hono/http-exception';
import { secureHeaders } from 'hono/secure-headers';
import boletoRoutes from './routes/boleto.routes.ts';

/**
 * Initializes and configures the Hono application.
 */
const app = new OpenAPIHono();

// Middlewares de segurança nas rotas da API
app.use('/api/*', secureHeaders());
app.use(
  '/api/*',
  bodyLimit({
    maxSize: 16 * 1024, // 16 KB
    onError: (c) => {
      return c.json(
        {
          success: false,
          message: 'O corpo da requisição excede o limite máximo permitido.',
        },
        413,
      );
    },
  }),
);

// Healthcheck
app.get('/health', (c) => {
  return c.json({ status: 'ok' });
});

// Rotas da API
app.route('/api/boleto', boletoRoutes);

// Documentação OpenAPI gerada automaticamente a partir das rotas OpenAPIHono
app.doc('/openapi.json', {
  openapi: '3.0.0',
  info: {
    version: '1.0.0',
    title: 'API Gerador de Boletos',
    description:
      'API para geração de dados de boletos bancários (Linha digitável e Código de Barras)',
  },
});

// Endpoint para a interface interativa do Scalar API Reference
app.get(
  '/docs',
  Scalar({
    url: '/openapi.json',
    pageTitle: 'API Gerador de Boletos — Docs',
  }),
);

// Mantém compatibilidade com links antigos de /swagger
app.get('/swagger', (c) => c.redirect('/docs', 301));

/**
 * Handler Global de Erros
 * Diferencia erros de entrada (Client-side) de erros inesperados (Server-side)
 */
app.onError((err, c) => {
  const isTest = typeof process !== 'undefined' && process.env?.NODE_ENV === 'test';

  // 1. Identifica JSON malformado (Erro de Sintaxe do Cliente)
  if (err instanceof SyntaxError && err.message.includes('JSON')) {
    if (!isTest) {
      console.warn(`[Client Error] Malformed JSON: ${err.message}`);
    }
    return c.json(
      {
        success: false,
        message: 'O corpo da requisição contém um JSON inválido.',
        error: err.message,
      },
      400,
    ); // Retorna 400 em vez de 500
  }

  // 2. Trata exceções HTTP disparadas propositalmente pelo Hono
  if (err instanceof HTTPException) {
    return err.getResponse();
  }

  // 3. Erro Inesperado (Server-side Error)
  if (!isTest) {
    console.error(`[Server Error] ${err.stack || err.message}`);
  }

  return c.json(
    {
      success: false,
      message: 'Ocorreu um erro interno no servidor.',
    },
    500,
  );
});

/**
 * Handler para rotas não encontradas (404)
 * Garante que o retorno seja sempre em formato JSON.
 */
app.notFound((c) => {
  return c.json({ success: false, message: 'Rota não encontrada.' }, 404);
});

export default app;
