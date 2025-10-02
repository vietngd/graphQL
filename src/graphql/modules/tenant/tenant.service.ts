import { logger } from "../../../config/logger";
import ApiClient from "../../../utils/apiClient";
import { Context } from "../../common/base.type";
import { handleApiError } from "../../../utils/errors";
import {
  SearchTenantsInput,
  SearchTenantsApiResponse,
  CreateTenantInput,
  CreateTenantOutput,
  CreateTenantUserInput,
  SearchTenantUsersInput,
  UpdateTenantUserInput,
  UpdateTenantInput,
  UpdateTenantOutput,
  GetTenantApiKeyInput,
  TenantApiKeyOutput,
  ActiveTenantOutput,
  DeactivateTenantOutput,
} from "./tenant.type";
import { env } from "@/config/env";
import { OffboardTenantOutput } from "./tenant.type";

export const offboardTenant = async (context: Context, tenantId: number) => {
  try {
    const res = await ApiClient({
      baseURL: env.ONBOARDING_SERVICE_ENDPOINT,
      url: `/ct-saas-onboarding/api/v1/onboarding/tenants/${tenantId}/offboard`,
      method: "post",
      data: "",
      headers: {
        Accept: "*/*",
      },
    });
    logger.info("Tenant offboarded:", res.data);
    return {
      __typename: "OffboardTenantOutput",
      ...(res?.data?.data || {}),
    } as OffboardTenantOutput as any;
  } catch (error: any) {
    handleApiError(error, `Offboard tenant ${tenantId}`);
  }
};

export const createTenant = async (
  context: Context,
  input: CreateTenantInput
) => {
  try {
    const res = await ApiClient({
      baseURL: env.ONBOARDING_SERVICE_ENDPOINT,
      url: "/ct-saas-onboarding/api/v1/onboarding/tenants",
      method: "post",
      data: input,
    });
    logger.info("Tenant created:", res.data);

    return {
      __typename: "CreateTenantOutput",
      ...res.data.data,
    } as CreateTenantOutput;
  } catch (error: any) {
    handleApiError(error, "Create tenant");
  }
};

export const searchTenants = async (
  context: Context,
  searchInput: SearchTenantsInput
) => {
  try {
    const url = `/ct-saas-tenant/api/v1/tenants/search`;

    // Prepare the search body without page, size, and sort
    const { page, size, sort, ...searchBody } = searchInput;

    const params: any = new URLSearchParams({
      page: page?.toString() || "",
      size: size?.toString() || "",
    });

    if (sort) {
      params.append("sort", sort);
      params.append("sort", "id,desc");
    }

    const res = await ApiClient({
      baseURL: env.TENANT_SERVICE_ENDPOINT,
      url,
      method: "post",
      data: searchBody,
      params: params,
    });
    logger.info("Tenants search retrieved:", res.data);

    const apiResponse = res.data as SearchTenantsApiResponse;

    return {
      __typename: "TenantListOutput",
      data: apiResponse?.data || [],
      total: apiResponse?.page?.totalElements || 0,
      page: apiResponse?.page?.number || 0,
      limit: apiResponse?.page?.size || 20,
      pageInfo: apiResponse?.page
        ? {
            ...apiResponse.page,
            hasNextPage: !apiResponse.page.last,
          }
        : {},
    } as any;
  } catch (error: any) {
    handleApiError(error, "Search tenants");
  }
};

export const checkSubdomainExistDirect = async (
  context: Context,
  subdomain: string
) => {
  try {
    const res = await ApiClient({
      baseURL: env.TENANT_SERVICE_ENDPOINT,
      url: `/ct-saas-tenant/api/v1/tenants/subdomains/${subdomain}/exists`,
      method: "get",
    });

    logger.info("Subdomain check result:", res.data);

    return {
      exists: res.data.data || false,
      subdomain: subdomain,
    };
  } catch (error: any) {
    handleApiError(error, "Check subdomain exist");
  }
};

export const createTenantUser = async (
  context: Context,
  input: CreateTenantUserInput
) => {
  try {
    const res = await ApiClient({
      baseURL: env.TENANT_SERVICE_ENDPOINT,
      url: "/ct-saas-tenant/api/v1/tenant-user",
      method: "post",
      data: input,
    });

    logger.info("Tenant user created:", res.data);

    return {
      __typename: "TenantUserOutput",
      data: res.data?.data,
    } as any;
  } catch (error: any) {
    handleApiError(error, "Create tenant user");
  }
};

export const searchTenantUsers = async (
  context: Context,
  input: SearchTenantUsersInput = {}
) => {
  try {
    const url = `/ct-saas-tenant/api/v1/tenant-user/search`;

    const params: any = new URLSearchParams({
      page: input.page?.toString() || "",
      size: input.size?.toString() || "",
      tenantId: input.tenantId?.toString() || "",
    });

    if (input.sort) {
      params.append("sort", input.sort);
      params.append("sort", "id,desc");
    }

    if (input.searchText) {
      params.append("searchText", input.searchText);
    }

    if (input.startAt) {
      params.append("startAt", input.startAt);
    }

    if (input.endAt) {
      params.append("endAt", input.endAt);
    }

    const res = await ApiClient({
      baseURL: env.TENANT_SERVICE_ENDPOINT,
      url,
      method: "get",
      params: params,
    });

    logger.info("Tenant users search retrieved:", res.data);

    const apiResponse = res.data as any;

    return {
      __typename: "TenantUserListOutput",
      data: apiResponse?.data || [],
      total: apiResponse?.page?.totalElements || 0,
      page: apiResponse?.page?.number || 0,
      limit: apiResponse?.page?.size || 20,
      pageInfo: apiResponse?.page
        ? {
            ...apiResponse.page,
            hasNextPage: !apiResponse.page.last,
          }
        : {},
    } as any;
  } catch (error: any) {
    handleApiError(error, "Search tenant users");
  }
};

export const getDetailTenantUser = async (context: Context, id: number) => {
  try {
    const res = await ApiClient({
      baseURL: env.TENANT_SERVICE_ENDPOINT,
      url: `/ct-saas-tenant/api/v1/tenant-user/${id}`,
      method: "get",
    });

    logger.info("Tenant user detail retrieved:", res.data);
    const apiResponse = res.data as any;

    return {
      __typename: "TenantUserOutput",
      data: apiResponse?.data,
    } as any;
  } catch (error: any) {
    handleApiError(error, `Get tenant user detail ${id}`);
  }
};

export const updateTenantUser = async (
  context: Context,
  id: number,
  input: UpdateTenantUserInput
) => {
  try {
    const res = await ApiClient({
      baseURL: env.TENANT_SERVICE_ENDPOINT,
      url: `/ct-saas-tenant/api/v1/tenant-user/${id}`,
      method: "put",
      data: input,
    });

    logger.info("Tenant user updated:", res.data);
    const apiResponse = res.data as any;
    return {
      __typename: "TenantUserOutput",
      data: apiResponse?.data,
    } as any;
  } catch (error: any) {
    handleApiError(error, `Update tenant user ${id}`);
  }
};

export const deleteTenantUser = async (context: Context, id: number) => {
  try {
    const res = await ApiClient({
      baseURL: env.TENANT_SERVICE_ENDPOINT,
      url: `/ct-saas-tenant/api/v1/tenant-user/${id}`,
      method: "delete",
    });

    logger.info("Tenant user deleted:", res.data);
    return true;
  } catch (error: any) {
    handleApiError(error, `Delete tenant user ${id}`);
  }
};

export const getDetailTenant = async (context: Context, id: number) => {
  try {
    const res = await ApiClient({
      baseURL: env.TENANT_SERVICE_ENDPOINT,
      url: `/ct-saas-tenant/api/v1/tenants/${id}`,
      method: "get",
    });

    logger.info("Tenant detail retrieved:", res.data);
    const apiResponse = res.data as any;

    return {
      __typename: "TenantOutput",
      data: apiResponse?.data,
    } as any;
  } catch (error: any) {
    handleApiError(error, `Get tenant detail for ID ${id}`);
  }
};

export const getTenantApiKey = async (
  context: Context,
  input: GetTenantApiKeyInput
) => {
  try {
    const res = await ApiClient({
      baseURL: env.TENANT_SERVICE_ENDPOINT,
      url: `/ct-saas-tenant/api/v1/tenants/${input.tenantId}/api-key`,
      method: "get",
      params: {
        password: input.password,
      },
      headers: {
        "x-client-type": input.clientType,
      },
    });

    logger.info("Tenant API key retrieved:", res.data);
    const apiResponse = res.data as any;

    return {
      __typename: "TenantApiKeyOutput",
      ...apiResponse?.data, // Spread the data directly instead of wrapping in 'data' field
    } as TenantApiKeyOutput as any;
  } catch (error: any) {
    handleApiError(error, `Get tenant API key for tenant ${input.tenantId}`);
  }
};

export const activeTenant = async (context: Context, tenantId: number) => {
  try {
    const res = await ApiClient({
      baseURL: env.TENANT_SERVICE_ENDPOINT,
      url: `/ct-saas-tenant/api/v1/tenants/${tenantId}/active`,
      method: "put",
    });

    logger.info("Tenant activated:", res.data);
    const apiResponse = res.data as any;

    return {
      __typename: "ActiveTenantOutput",
      data: apiResponse?.data,
    } as ActiveTenantOutput as any;
  } catch (error: any) {
    logger.error(`Activate tenant failed: ${JSON.stringify(error)}`);
    return { __typename: "ErrorResponse", ...error.data } as any;
  }
};

export const deactivateTenant = async (context: Context, tenantId: number) => {
  try {
    const res = await ApiClient({
      baseURL: env.TENANT_SERVICE_ENDPOINT,
      url: `/ct-saas-tenant/api/v1/tenants/${tenantId}/deactivate`,
      method: "put",
    });

    logger.info("Tenant deactivated:", res.data);
    const apiResponse = res.data as any;

    return {
      __typename: "DeactivateTenantOutput",
      data: apiResponse?.data || "SUCCESS",
    } as DeactivateTenantOutput as any;
  } catch (error: any) {
    logger.error(`Deactivate tenant failed: ${JSON.stringify(error)}`);
    return { __typename: "ErrorResponse", ...error.data } as any;
  }
};

export const updateTenant = async (
  context: Context,
  tenantId: number,
  input: UpdateTenantInput
) => {
  try {
    const res = await ApiClient({
      baseURL: env.TENANT_SERVICE_ENDPOINT,
      url: `/ct-saas-tenant/api/v1/tenants/${tenantId}`,
      method: "put",
      data: input,
    });

    logger.info("Tenant updated:", res.data);
    const apiResponse = res.data as any;

    return {
      __typename: "UpdateTenantOutput",
      ...apiResponse?.data,
    } as UpdateTenantOutput as any;
  } catch (error: any) {
    handleApiError(error, `Update tenant ${tenantId}`);
  }
};
