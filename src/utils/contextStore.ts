import { Context } from "../graphql/common/base.type";

// Store để lưu trữ context của request hiện tại
let currentContext: Context | null = null;

export const setContext = (context: Context): void => {
  currentContext = context;
};

export const getContext = (): Context | null => {
  return currentContext;
};

export const clearContext = (): void => {
  currentContext = null;
};

export const getAuthorizationHeader = (): string | undefined => {
  if (!currentContext?.headers) {
    return undefined;
  }

  const authHeader =
    currentContext.headers["authorization"] ||
    currentContext.headers["Authorization"];
  return authHeader;
};

// Export object với các functions để dễ sử dụng
export const contextStore = {
  setContext,
  getContext,
  clearContext,
  getAuthorizationHeader,
};
