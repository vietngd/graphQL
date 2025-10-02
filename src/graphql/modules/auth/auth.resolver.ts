import { Context } from "@/graphql/common/base.type";
import { logger } from "@/config/logger";
import { getTermsPolicies } from "./auth.service";

export const resolvers = {
  Query: {
    auth: () => ({}),
  },

  AuthQueries: {
    termsPolicies: async (_: any, __: any, context: Context) => {
      try {
        logger.info("Auth.Query.termsPolicies: requested");
        const result = await getTermsPolicies();
        logger.info("Auth.Query.termsPolicies: success");
        return result;
      } catch (error: any) {
        logger.error(`Auth.Query.termsPolicies: error: ${error.message}`);
        throw error;
      }
    },
  },
};
