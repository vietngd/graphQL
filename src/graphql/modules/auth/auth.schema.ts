import { gql } from "apollo-server";
import { baseTypeDefs } from "../../common/base.schema";

export const typeDefs = gql`
  ${baseTypeDefs}

  type UserDetail {
    userId: String!
    username: String!
    email: String!
    phoneNumber: String
    givenName: String
    familyName: String
  }

  type LoginOutput {
    accessToken: String
    expiresIn: Int
    tokenType: String
    refreshToken: String
    idToken: String
  }

  # Terms/Policies types
  type TermsPolicy {
    id: Int!
    name: String!
    version: Int!
    status: String!
    effectiveDate: String
    publishDate: String
    emailSendStatus: String
    cancelReason: String
    content: String
    pdfUrl: String
    orgId: String
    groupId: String
    createdBy: String
    updatedBy: String
    createdAt: String
    updatedAt: String
    deletedAt: String
    view: String
    hasChildren: Boolean
  }

  type TermsPoliciesOutput {
    data: [TermsPolicy!]!
  }

  union TermsPoliciesResponse = TermsPoliciesOutput | ErrorResponse

  # Namespaced queries for auth
  type AuthQueries {
    termsPolicies: TermsPoliciesResponse!
  }

  # Expose auth namespace on root Query
  type Query {
    auth: AuthQueries!
  }
`;
