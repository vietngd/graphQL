import { gql } from 'apollo-server';
import { baseTypeDefs } from '../../common/base.schema';

export const typeDefs = gql`
  ${baseTypeDefs}

  # VAT Type
  type Vat {
    id: Int
    name: String!
    rate: Float!
    description: String!
    isDefault: Boolean!
    note: String!
    isActive: Boolean!
    createdAt: String
    updatedAt: String
  }

  # Input Types
  input CreateVatInput {
    name: String!
    rate: Float!
    description: String!
    isDefault: Boolean!
    note: String!
    isActive: Boolean!
  }

  # Output Types
  type CreateVatOutput {
    id: Int!
    name: String!
    rate: Float!
    description: String!
    isDefault: Boolean!
    note: String!
    isActive: Boolean!
    createdAt: String!
  }

  type VatDetailOutput {
    data: Vat
  }

  # Response Union Types
  union CreateVatResponse = CreateVatOutput | ErrorResponse
  union VatDetailResponse = VatDetailOutput | ErrorResponse

  # Namespaced queries for vat
  type VatQueries {
    getVatDetail(vatId: Int!): VatDetailResponse!
  }

  # Namespaced mutations for vat
  type VatMutations {
    createVat(input: CreateVatInput!): CreateVatResponse!
  }

  # Expose vat namespace on root types
  type Query {
    vat: VatQueries!
  }

  type Mutation {
    vat: VatMutations!
  }
`;
