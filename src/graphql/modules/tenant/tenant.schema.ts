import { gql } from "apollo-server";
import { baseTypeDefs } from "../../common/base.schema";

export const typeDefs = gql`
  ${baseTypeDefs}

  type AuditColumns {
    createdAt: String
    updatedAt: String
    createdBy: String
    updatedBy: String
  }

  # Bảng tenant - thuộc ct-saas-tenant
  type Tenant {
    id: Int
    name: String
    subdomain: String
    type: Type
    businessModel: TenantBusinessModel
    stage: Stage
    status: Status
    tier: Tier
    apiKey: String
    companyEmailAddress: String
    companyHoAddress: String
    companyPhoneNumber: String
    logoUrl: String
    representativeName: String
    solutionCode: Solution
    createdBy: String
    createdByUsername: String
    registeredAt: String
    effectedAt: String
    expiryAt: String
    createdAt: String
  }

  type TenantList {
    tenants: [Tenant]
    total: Int
    page: Int
    limit: Int
  }

  type TenantOutput {
    data: Tenant
  }

  type CreateTenantOutput {
    id: Int
    code: String
    message: String
    name: String
    stage: String
    status: String
    subdomain: String
    type: String
    createdAt: String
  }

  type OffboardTenantOutput {
    id: Int
    code: String
    message: String
    name: String
    stage: String
    status: String
    subdomain: String
    type: String
    createdAt: String
  }

  type TenantApiKeyOutput {
    apiKey: String
    id: Int
    name: String
  }

  type ActiveTenantOutput {
    data: String
  }

  type DeactivateTenantOutput {
    data: String
  }

  type SubdomainCheckOutput {
    exists: Boolean
    subdomain: String
  }

  type PageInfo {
    number: Int
    size: Int
    numberOfElements: Int
    totalPages: Int
    totalElements: Int
    first: Boolean
    last: Boolean
    hasNextPage: Boolean
  }

  type TenantListOutput {
    data: [Tenant!]!
    total: Int
    page: Int
    limit: Int
    pageInfo: PageInfo
  }

  union TenantResponse = TenantOutput | ErrorResponse
  union CreateTenantResponse = CreateTenantOutput | ErrorResponse
  union SubdomainCheckResponse = SubdomainCheckOutput | ErrorResponse
  union TenantListResponse = TenantListOutput | ErrorResponse
  union OffboardTenantResponse = OffboardTenantOutput | ErrorResponse
  union TenantApiKeyResponse = TenantApiKeyOutput | ErrorResponse
  union ActiveTenantResponse = ActiveTenantOutput | ErrorResponse
  union DeactivateTenantResponse = DeactivateTenantOutput | ErrorResponse
  union UpdateTenantResponse = UpdateTenantOutput | ErrorResponse

  # Bảng tenant_users - thuộc ct-saas-tenant
  type TenantUser {
    id: Int
    tenantId: Int
    tenantSubscriptionId: Int
    userName: String
    fullName: String
    phoneNumber: String
    emailAddress: String
    roleCode: String
    avatarUrl: String
    roleId: Int
    status: TenantUserStatus
    loginMethod: LoginMethod
    createdBy: String
    updatedBy: String
    createdAt: String
    updatedAt: String
    deletedAt: String
  }

  type TenantUserOutput {
    data: TenantUser
  }

  type TenantUserListOutput {
    data: [TenantUser!]!
    total: Int
    page: Int
    limit: Int
  }

  union TenantUserResponse = TenantUserOutput | ErrorResponse
  union TenantUserListResponse = TenantUserListOutput | ErrorResponse

  # Bảng predefined_saas_roles - thuộc sec-iam-service
  type PredefinedSaasRole {
    id: String
    code: String
    auditColumns: AuditColumns
  }

  type PredefinedSaasRoleOutput {
    data: PredefinedSaasRole
  }

  type PredefinedSaasRoleListOutput {
    data: [PredefinedSaasRole!]!
    total: Int
    page: Int
    limit: Int
  }

  union PredefinedSaasRoleResponse = PredefinedSaasRoleOutput | ErrorResponse
  union PredefinedSaasRoleListResponse =
      PredefinedSaasRoleListOutput
    | ErrorResponse

  # Bảng tenant_invoice_info - thuộc ct-saas-tenant
  type TenantInvoiceInfo {
    id: String
    tenant_id: String
    tax_code: String
    invoice_company_name: String
    invoice_company_address: String
    invoice_company_email_address: String
    auditColumns: AuditColumns
  }

  type TenantInvoiceInfoOutput {
    data: TenantInvoiceInfo
  }

  type TenantInvoiceInfoListOutput {
    data: [TenantInvoiceInfo!]!
    total: Int
    page: Int
    limit: Int
  }

  union TenantInvoiceInfoResponse = TenantInvoiceInfoOutput | ErrorResponse
  union TenantInvoiceInfoListResponse =
      TenantInvoiceInfoListOutput
    | ErrorResponse

  enum Solution {
    LMS
    SMS
    TUMS
    TEMS
  }

  enum TenantBusinessModel {
    OPEN_SCHOOL
    PRIVATE_SCHOOL
    EDU_CENTER
    INDIVIDUAL
  }

  enum Tier {
    FREE
    STANDARD
    GOLD
    ENTERPRISE
  }

  enum Type {
    SCHOOL
    EDU_CENTER
    INDIVIDUAL
  }

  enum Stage {
    PROCUREMENT
    PROVISIONED
    OPEN
    ACTIVE
    INACTIVE
    DELETED
  }

  enum Status {
    PROVISIONING
    PROVISIONED
    AWAITING_ACTIVATION
    ACTIVATING
    ACTIVATED
    DEACTIVATING
    DEACTIVATED
    OFFBOARDING
    OFFBOARDED
  }

  input CreateTenantInput {
    name: String!
    type: Type
    subdomain: String!
    logoUrl: String
    representativeName: String!
    companyPhoneNumber: String!
    companyEmailAddress: String!
    companyHoAddress: String!
    expirationTime: String
    solution: Solution
    startTime: String
    tenantBusinessModel: TenantBusinessModel
    tier: Tier
  }

  input UpdateTenantInput {
    businessModel: TenantBusinessModel
    companyEmailAddress: String
    companyHoAddress: String
    companyPhoneNumber: String
    logoUrl: String
    name: String
    representativeName: String
    type: Type
  }

  type UpdateTenantOutput {
    businessModel: TenantBusinessModel
    companyEmailAddress: String
    companyHoAddress: String
    companyPhoneNumber: String
    id: Int
    logoUrl: String
    name: String
    representativeName: String
    type: Type
  }

  input SearchTenantsInput {
    page: Int
    size: Int
    endTo: String
    name: String
    stages: [Stage]
    startFrom: String
    statuses: [Status]
    tiers: [Tier]
    sort: [String]
  }

  input SearchTenantUsersInput {
    searchText: String
    tenantId: Int
    startAt: String
    endAt: String
    page: Int
    size: Int
    sort: [String]
  }

  enum TenantUserStatus {
    PENDING_ACTIVATION
    ACTIVE
    INACTIVE
    DELETED
  }

  enum LoginMethod {
    EMAIL
    PHONE
  }

  input CreateTenantUserInput {
    avatarUrl: String
    emailAddress: String!
    fullName: String
    phoneNumber: String
    roleCode: String
    roleId: Int
    tenantId: Int!
    tenantSubscriptionId: Int
    loginMethod: LoginMethod
  }

  input UpdateTenantUserInput {
    avatarUrl: String
    emailAddress: String
    fullName: String
    phoneNumber: String
    roleCode: String
    roleId: Int
  }

  input GetTenantApiKeyInput {
    tenantId: Int!
    password: String!
    clientType: String!
  }

  # Namespaced queries for tenant
  type TenantQueries {
    searchTenants(input: SearchTenantsInput): TenantListResponse!
    subdomainCheck(subdomain: String!): SubdomainCheckOutput!
    searchTenantUsers(input: SearchTenantUsersInput): TenantUserListResponse!
    getDetailTenantUser(tenantUserId: Int!): TenantUserResponse!
    getDetailTenant(tenantId: Int!): TenantResponse!
    getTenantApiKey(input: GetTenantApiKeyInput!): TenantApiKeyResponse!
  }

  # Namespaced mutations for tenant
  type TenantMutations {
    createTenant(input: CreateTenantInput!): CreateTenantResponse!
    createTenantUser(input: CreateTenantUserInput!): TenantUserResponse!
    updateTenantUser(
      tenantUserId: Int!
      input: UpdateTenantUserInput!
    ): TenantUserResponse!
    deleteTenantUser(tenantUserId: Int!): Boolean!
    offboardTenant(tenantId: Int!): OffboardTenantResponse!
    activeTenant(tenantId: Int!): ActiveTenantResponse!
    deactivateTenant(tenantId: Int!): DeactivateTenantResponse!
    editTenant(tenantId: Int!, input: UpdateTenantInput!): UpdateTenantResponse!
  }

  # Expose tenant namespace on root types
  type Query {
    tenant: TenantQueries!
  }

  type Mutation {
    tenant: TenantMutations!
  }
`;
