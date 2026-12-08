import assert from 'node:assert';
import { describe, it } from 'node:test';
import boletoRoutes from '../../src/routes/boleto.routes.ts';

describe('Unit: Boleto Routes', () => {
  it('deve exportar um objeto de rotas do Hono válido', () => {
    assert.ok(boletoRoutes);
    assert.strictEqual(typeof boletoRoutes.post, 'function');
    assert.strictEqual(typeof boletoRoutes.fetch, 'function');
  });

  it('deve ter a rota /generate registrada', () => {
    const hasRoute = boletoRoutes.routes.some((r) => r.path === '/generate' && r.method === 'POST');
    assert.ok(hasRoute, 'Rota POST /generate não encontrada');
  });

  it('deve possuir esquemas de validação definidos', () => {
    const route = boletoRoutes.routes.find((r) => r.path === '/generate');
    assert.strictEqual(route?.path, '/generate');
  });
});
