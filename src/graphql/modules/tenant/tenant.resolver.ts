import { Context } from "../../common/base.type";
import { logger } from "../../../config/logger";
import {
  createTenant,
  searchTenants,
  checkSubdomainExistDirect,
  createTenantUser,
  searchTenantUsers,
  getDetailTenantUser,
  updateTenantUser,
  deleteTenantUser,
  getDetailTenant,
  offboardTenant,
  getTenantApiKey,
  activeTenant,
  deactivateTenant,
  updateTenant,
} from "./tenant.service";
import {
  SearchTenantsInput,
  CreateTenantInput,
  CreateTenantUserInput,
  SearchTenantUsersInput,
  UpdateTenantUserInput,
  UpdateTenantInput,
  GetTenantApiKeyInput,
} from "./tenant.type";

export const resolvers = {
  Query: {
    tenant: () => ({}),
  },

  Mutation: {
    tenant: () => ({}),
  },

  TenantQueries: {
    searchTenants: async (
      _: any,
      { input }: { input?: SearchTenantsInput },
      context: Context
    ) => {
      try {
        logger.info(`Tenant.Query.searchTenants: requested with input:`, input);
        const result = await searchTenants(context, input || {});
        logger.info("Tenant.Query.searchTenants: success");
        return result;
      } catch (error: any) {
        logger.error(`Tenant.Query.searchTenants: error: ${error.message}`);
        throw error;
      }
    },

    subdomainCheck: async (
      _: any,
      { subdomain }: { subdomain: string },
      context: Context
    ) => {
      try {
        logger.info(
          `Tenant.Query.subdomainCheck: requested for subdomain: ${subdomain}`
        );
        const result = await checkSubdomainExistDirect(context, subdomain);
        logger.info("Tenant.Query.subdomainCheck: success");
        return result;
      } catch (error: any) {
        logger.error(`Tenant.Query.subdomainCheck: error: ${error.message}`);
        throw error;
      }
    },
    searchTenantUsers: async (
      _: any,
      { input }: { input?: SearchTenantUsersInput },
      context: Context
    ) => {
      try {
        logger.info(
          `Tenant.Query.searchTenantUsers: requested with input:`,
          input
        );
        const result = await searchTenantUsers(context, input || {});
        logger.info("Tenant.Query.searchTenantUsers: success");
        return result;
      } catch (error: any) {
        logger.error(`Tenant.Query.searchTenantUsers: error: ${error.message}`);
        throw error;
      }
    },
    getDetailTenantUser: async (
      _: any,
      { tenantUserId }: { tenantUserId: number },
      context: Context
    ) => {
      try {
        logger.info(
          `Tenant.Query.getDetailTenantUser: requested tenantUserId: ${tenantUserId}`
        );
        const result = await getDetailTenantUser(context, tenantUserId);
        logger.info("Tenant.Query.getDetailTenantUser: success");
        return result;
      } catch (error: any) {
        logger.error(
          `Tenant.Query.getDetailTenantUser: error: ${error.message}`
        );
        throw error;
      }
    },
    getDetailTenant: async (
      _: any,
      { tenantId }: { tenantId: number },
      context: Context
    ) => {
      try {
        logger.info(
          `Tenant.Query.getDetailTenant: requested tenantId: ${tenantId}`
        );
        const result = await getDetailTenant(context, tenantId);
        logger.info("Tenant.Query.getDetailTenant: success");
        return result;
      } catch (error: any) {
        logger.error(`Tenant.Query.getDetailTenant: error: ${error.message}`);
        throw error;
      }
    },
    getTenantApiKey: async (
      _: any,
      { input }: { input: GetTenantApiKeyInput },
      context: Context
    ) => {
      try {
        logger.info(
          `Tenant.Query.getTenantApiKey: requested with input:`,
          input
        );
        const result = await getTenantApiKey(context, input);
        logger.info("Tenant.Query.getTenantApiKey: success");
        return result;
      } catch (error: any) {
        logger.error(`Tenant.Query.getTenantApiKey: error: ${error.message}`);
        throw error;
      }
    },
  },

  TenantMutations: {
    createTenant: async (
      _: any,
      { input }: { input: CreateTenantInput },
      context: Context
    ) => {
      try {
        logger.info("Tenant.Mutation.createTenant: requested", input);
        const result = await createTenant(context, input);
        logger.info("Tenant.Mutation.createTenant: success");
        return result;
      } catch (error: any) {
        logger.error(`Tenant.Mutation.createTenant: error: ${error.message}`);
        throw error;
      }
    },
    createTenantUser: async (
      _: any,
      { input }: { input: CreateTenantUserInput },
      context: Context
    ) => {
      try {
        logger.info("Tenant.Mutation.createTenantUser: requested", input);
        const result = await createTenantUser(context, input);
        logger.info("Tenant.Mutation.createTenantUser: success");
        return result;
      } catch (error: any) {
        logger.error(
          `Tenant.Mutation.createTenantUser: error: ${error.message}`
        );
        throw error;
      }
    },
    updateTenantUser: async (
      _: any,
      {
        tenantUserId,
        input,
      }: { tenantUserId: number; input: UpdateTenantUserInput },
      context: Context
    ) => {
      try {
        logger.info("Tenant.Mutation.updateTenantUser: requested", {
          tenantUserId,
          input,
        });
        const result = await updateTenantUser(context, tenantUserId, input);
        logger.info("Tenant.Mutation.updateTenantUser: success");
        return result;
      } catch (error: any) {
        logger.error(
          `Tenant.Mutation.updateTenantUser: error: ${error.message}`
        );
        throw error;
      }
    },
    deleteTenantUser: async (
      _: any,
      { tenantUserId }: { tenantUserId: number },
      context: Context
    ) => {
      try {
        logger.info(
          `Tenant.Mutation.deleteTenantUser: requested tenantUserId: ${tenantUserId}`
        );
        const result = await deleteTenantUser(context, tenantUserId);
        logger.info("Tenant.Mutation.deleteTenantUser: success");
        return result;
      } catch (error: any) {
        logger.error(
          `Tenant.Mutation.deleteTenantUser: error: ${error.message}`
        );
        throw error;
      }
    },
    offboardTenant: async (
      _: any,
      { tenantId }: { tenantId: number },
      context: Context
    ) => {
      try {
        logger.info(
          `Tenant.Mutation.offboardTenant: requested tenantId: ${tenantId}`
        );
        const result = await offboardTenant(context, tenantId);
        logger.info("Tenant.Mutation.offboardTenant: success");
        return result;
      } catch (error: any) {
        logger.error(`Tenant.Mutation.offboardTenant: error: ${error.message}`);
        throw error;
      }
    },
    activeTenant: async (
      _: any,
      { tenantId }: { tenantId: number },
      context: Context
    ) => {
      try {
        logger.info(
          `Tenant.Mutation.activeTenant: requested tenantId: ${tenantId}`
        );
        const result = await activeTenant(context, tenantId);
        logger.info("Tenant.Mutation.activeTenant: success");
        return result;
      } catch (error: any) {
        logger.error(`Tenant.Mutation.activeTenant: error: ${error.message}`);
        throw error;
      }
    },
    deactivateTenant: async (
      _: any,
      { tenantId }: { tenantId: number },
      context: Context
    ) => {
      try {
        logger.info(
          `Tenant.Mutation.deactivateTenant: requested tenantId: ${tenantId}`
        );
        const result = await deactivateTenant(context, tenantId);
        logger.info("Tenant.Mutation.deactivateTenant: success");
        return result;
      } catch (error: any) {
        logger.error(
          `Tenant.Mutation.deactivateTenant: error: ${error.message}`
        );
        throw error;
      }
    },
    editTenant: async (
      _: any,
      { tenantId, input }: { tenantId: number; input: UpdateTenantInput },
      context: Context
    ) => {
      try {
        logger.info("Tenant.Mutation.editTenant: requested", {
          tenantId,
          input,
        });
        const result = await updateTenant(context, tenantId, input);
        logger.info("Tenant.Mutation.editTenant: success");
        return result;
      } catch (error: any) {
        logger.error(`Tenant.Mutation.editTenant: error: ${error.message}`);
        throw error;
      }
    },
  },
};
