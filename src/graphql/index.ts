import { mergeTypeDefs, mergeResolvers } from "@graphql-tools/merge";
import { orderTypeDefs, orderResolvers } from "./modules/order";
import {
  typeDefs as vatTypeDefs,
  resolvers as vatResolvers,
} from "./modules/vat";

export const typeDefs = mergeTypeDefs([orderTypeDefs, vatTypeDefs]);
export const resolvers = mergeResolvers([orderResolvers, vatResolvers]);
