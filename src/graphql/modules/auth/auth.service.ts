import { logger } from "@/config/logger";
import ApiClient from "@/utils/apiClient";
import { Context } from "@/graphql/common/base.type";
import { env } from "@/config/env";
import { handleApiError } from "@/utils/errors";

export const getTermsPolicies = async () => {
  try {
    const res = await ApiClient({
      baseURL: env.API_SERVICE_ENDPOINT,
      url: "/material/api/v1/terms-policies",
      method: "get",
    });
    logger.info("res.data", res.data);
    logger.info(
      `Response terms-policies from API: ${JSON.stringify(res.data)}`
    );

    return {
      __typename: "TermsPoliciesOutput",
      data: res.data?.data || [],
    } as any;
  } catch (error: any) {
    handleApiError(error, "Get terms policies");
  }
};
