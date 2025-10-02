import { gql } from "apollo-server-express";

export const baseTypeDefs = gql`
  scalar DateTime
  scalar JSON

  #   directive @auth(requires: Role = ADMIN) on FIELD_DEFINITION | OBJECT

  type PageInfo {
    hasNextPage: Boolean!
    endCursor: String
  }

  type ErrorResponse {
    code: String
    message: String
    statusCode: String
    timestamp: String
    traceId: String
    error: ErrorDetails
  }

  type ErrorDetails {
    type: String
    title: String
    status: Int
    detail: String
    instance: String
    code: String
    exception: ExceptionDetails
  }

  type ExceptionDetails {
    type: String
    message: String
    causeMessage: String
    rootCauseMessage: String
    stackTrace: [JSON]
  }

  input PaginationInput {
    limit: Int! = 10
    cursor: String
  }
`;
