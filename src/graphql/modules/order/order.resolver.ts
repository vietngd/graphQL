import { Context } from '@/graphql/common/base.type';
import { logger } from '@/config/logger';
import { createOrder } from './order.service';
import { CreateOrderInput } from './order.type';

export const resolvers = {
  Mutation: {
    order: () => ({}),
  },

  OrderMutations: {
    createOrder: async (
      _: any,
      { input }: { input: CreateOrderInput },
      context: Context
    ) => {
      try {
        logger.info('Order.Mutation.createOrder: requested', input);
        const result = await createOrder(context, input);
        logger.info('Order.Mutation.createOrder: success');
        return result;
      } catch (error: any) {
        logger.error(`Order.Mutation.createOrder: error: ${error.message}`);
        throw error;
      }
    },
  },
};
