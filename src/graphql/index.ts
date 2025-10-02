import { authResolvers, authTypeDefs } from "./modules/auth";
import { mergeTypeDefs, mergeResolvers } from "@graphql-tools/merge";
import { uploadTypeDefs, uploadResolvers } from "./modules/upload";

export const typeDefs = mergeTypeDefs([authTypeDefs, uploadTypeDefs]);
export const resolvers = mergeResolvers([authResolvers, uploadResolvers]);
