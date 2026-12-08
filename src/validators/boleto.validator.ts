import { z } from 'zod';

/**
 * Schema for validating the input parameters for boleto generation.
 * All fields are optional, mirroring the @box4dev/gerador-boleto package's flexibility.
 */
export const gerarBoletoSchema = z.strictObject({
  banco: z.enum(['bradesco', 'caixa', 'itau', 'santander']).optional(),
  dataEmissao: z.iso.date().optional(),
  dataVencimento: z.iso.date().optional(),
  valorDocumento: z.number().int().positive().max(99_999_999_99).optional(),
  nossoNumero: z.string().max(20).optional(),
  agencia: z.string().max(10).optional(),
  codigoCedente: z.string().max(20).optional(),
  carteira: z.string().max(10).optional(),
  localPagamento: z.string().max(255).optional(),
  numeroDocumento: z.string().max(30).optional(),
  cedente: z.string().max(150).optional(),
  cedenteCnpj: z.string().max(18).optional(),
  instrucoesPagamento: z.string().max(500).optional(),
  identificadorEmissao: z.string().max(10).optional(),
});

export type GerarBoletoInput = z.infer<typeof gerarBoletoSchema>;
