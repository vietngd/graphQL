import { Context } from "@/graphql/common/base.type";
import { logger } from "@/config/logger";
import { createOrder, calculateOrderTotal, getSuggestionFood } from "./order.service";
import { CreateOrderInput, GetSuggestionFoodInput } from "./order.type";

export const resolvers = {
  Query: {
    order: () => ({}),
  },

  Mutation: {
    order: () => ({}),
  },

  OrderQueries: {
    getSuggestionFood: async (
      _: any,
      { input }: { input: GetSuggestionFoodInput },
      context: Context
    ) => {
      try {
        logger.info("Order.Query.getSuggestionFood: requested", input);
        const result = await getSuggestionFood(context, input);
        logger.info("Order.Query.getSuggestionFood: success");
        return result;
      } catch (error: any) {
        logger.error(`Order.Query.getSuggestionFood: error: ${error.message}`);
        throw error;
      }
    },
  },

  OrderMutations: {
    createOrder: async (
      _: any,
      { input }: { input: CreateOrderInput },
      context: Context
    ) => {
      try {
        logger.info("Order.Mutation.createOrder: requested", input);
        const result = await createOrder(context, input);
        logger.info("Order.Mutation.createOrder: success");
        return result;
      } catch (error: any) {
        logger.error(`Order.Mutation.createOrder: error: ${error.message}`);
        throw error;
      }
    },
    calculateOrderTotal: async (
      _: any,
      { input }: { input: CreateOrderInput },
      context: Context
    ) => {
      try {
        logger.info("Order.Mutation.calculateOrderTotal: requested", input);
        const result = await calculateOrderTotal(context, input);
        logger.info("Order.Mutation.calculateOrderTotal: success");
        return result;
      } catch (error: any) {
        logger.error(
          `Order.Mutation.calculateOrderTotal: error: ${error.message}`
        );
        throw error;
      }
    },
  },
};
