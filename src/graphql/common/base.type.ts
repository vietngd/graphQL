export interface PaginationArgs {
  first?: number;
  after?: string;
  last?: number;
  before?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasNextPage: boolean;
}

export interface COPResponse<T> {
  code: Number;
  message: String;
  data: T;
}

export interface ErrorResponse {
  code?: string;
  message?: string;
  statusCode?: string;
  timestamp?: string;
  traceId?: string;
  error?: {
    type?: string;
    title?: string;
    status?: number;
    detail?: string;
    instance?: string;
    code?: string;
    exception?: {
      type?: string;
      message?: string;
      causeMessage?: string;
      rootCauseMessage?: string;
      stackTrace?: any[];
    };
  };
}

export interface Context {
  req: any;
  headers?: Record<string, string>;
  res: any;
}
