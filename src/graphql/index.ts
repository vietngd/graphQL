import { authResolvers, authTypeDefs } from "./modules/auth";
import { mergeTypeDefs, mergeResolvers } from "@graphql-tools/merge";
import { tenantTypeDefs, tenantResolvers } from "./modules/tenant";
import { uploadTypeDefs, uploadResolvers } from "./modules/upload";

export const typeDefs = mergeTypeDefs([
  authTypeDefs,
  tenantTypeDefs,
  uploadTypeDefs,
]);
export const resolvers = mergeResolvers([
  authResolvers,
  tenantResolvers,
  uploadResolvers,
]);
