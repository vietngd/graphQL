import { Context } from '@/graphql/common/base.type';
import { logger } from '@/config/logger';
import { createVat, getVatDetail } from './vat.service';
import { CreateVatInput } from './vat.type';

export const resolvers = {
  Query: {
    vat: () => ({}),
  },

  Mutation: {
    vat: () => ({}),
  },

  VatQueries: {
    getVatDetail: async (
      _: any,
      { vatId }: { vatId: number },
      context: Context
    ) => {
      try {
        logger.info(`VAT.Query.getVatDetail: requested vatId: ${vatId}`);
        const result = await getVatDetail(context, vatId);
        logger.info('VAT.Query.getVatDetail: success');
        return result;
      } catch (error: any) {
        logger.error(`VAT.Query.getVatDetail: error: ${error.message}`);
        throw error;
      }
    },
  },

  VatMutations: {
    createVat: async (
      _: any,
      { input }: { input: CreateVatInput },
      context: Context
    ) => {
      try {
        logger.info('VAT.Mutation.createVat: requested', input);
        const result = await createVat(context, input);
        logger.info('VAT.Mutation.createVat: success');
        return result;
      } catch (error: any) {
        logger.error(`VAT.Mutation.createVat: error: ${error.message}`);
        throw error;
      }
    },
  },
};
