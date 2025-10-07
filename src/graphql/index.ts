import { mergeTypeDefs, mergeResolvers } from "@graphql-tools/merge";
import { orderTypeDefs, orderResolvers } from "./modules/order";

export const typeDefs = mergeTypeDefs([orderTypeDefs]);
export const resolvers = mergeResolvers([orderResolvers]);
