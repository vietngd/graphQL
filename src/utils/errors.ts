import { GraphQLError } from "graphql/error/GraphQLError";
import { ErrorResponse } from "@/graphql/common/base.type";

export const authenticationError = (
  message: string = "Authentication required"
) => {
  return new GraphQLError(message, {
    extensions: {
      code: "UNAUTHENTICATED",
      http: { status: 401 },
    },
  });
};

export const authorizationError = (
  message: string = "Insufficient permissions",
  data?: any
) => {
  return new GraphQLError(message, {
    extensions: {
      code: "FORBIDDEN",
      http: { status: 403 },
      data,
    },
  });
};

export const validationError = (message: string, field?: string) => {
  return new GraphQLError(message, {
    extensions: {
      code: "BAD_USER_INPUT",
      field,
      http: { status: 400 },
    },
  });
};

export const missXClientError = (
  message: string = "Miss Header X Client Type",
  field?: string
) => {
  return new GraphQLError(message, {
    extensions: {
      code: "MISS_X_CLIENT",
      field,
      http: { status: 400 },
    },
  });
};

export const notFoundError = (resource: string = "Resource") => {
  return new GraphQLError(`${resource} not found`, {
    extensions: {
      code: "NOT_FOUND",
      http: { status: 404 },
    },
  });
};

export const isValidationError = (error: unknown): boolean => {
  return Boolean(
    error &&
      typeof error === "object" &&
      (error as any)?.extensions?.code === "BAD_USER_INPUT"
  );
};

/**
 * Maps an API ErrorResponse to a GraphQL error
 * @param errorResponse - The error response from the API
 * @param defaultMessage - Optional default message if no message is found
 * @returns GraphQLError instance
 */
export const mapApiErrorToGraphQLError = (
  errorResponse: ErrorResponse,
  defaultMessage: string = "An error occurred"
): any => {
  // Extract the main error message
  const message = errorResponse.message || defaultMessage;

  // Determine the status code

  // Build extensions object with all relevant information
  const extensions: any = {
    code: errorResponse.error?.code || "INTERNAL_SERVER_ERROR",
    http: { status: errorResponse.error?.status || 500 },
  };

  extensions.data = errorResponse;

  return new GraphQLError(message, { extensions });
};

/**
 * Helper function to handle API errors and map them to GraphQL errors
 * @param error - The error from API call (ApiError interface)
 * @param operation - Description of the operation that failed (for logging)
 * @returns Throws GraphQLError or returns ErrorResponse object
 */
export const handleApiError = (
  error: any,
  operation: string = "API call"
): never | any => {
  // Log the error for debugging
  console.error(`${operation} failed:`, error);

  // If it's an API error with data, map it to GraphQL error
  if (error.isAxiosError && error.data) {
    const graphqlError = mapApiErrorToGraphQLError(error.data);
    throw graphqlError;
  }

  // If it's a general error, create a generic GraphQL error
  const message = error.message || "An unexpected error occurred";
  const graphqlError = new GraphQLError(message, {
    extensions: {
      code: "INTERNAL_SERVER_ERROR",
      http: { status: 500 },
      operation,
      data: error,
    },
  });
  throw graphqlError;
};
