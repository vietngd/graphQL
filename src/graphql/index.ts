import { authResolvers, authTypeDefs } from './modules/auth';
import { mergeTypeDefs, mergeResolvers } from '@graphql-tools/merge';
import { tenantTypeDefs, tenantResolvers } from './modules/tenant';
import { uploadTypeDefs, uploadResolvers } from './modules/upload';
// import { orderTypeDefs, orderResolvers } from './modules/order';
import {
  typeDefs as vatTypeDefs,
  resolvers as vatResolvers,
} from './modules/vat';

export const typeDefs = mergeTypeDefs([
  authTypeDefs,
  tenantTypeDefs,
  uploadTypeDefs,
  // orderTypeDefs,
  vatTypeDefs,
]);
export const resolvers = mergeResolvers([
  authResolvers,
  tenantResolvers,
  uploadResolvers,
  // orderResolvers,
  vatResolvers,
]);
