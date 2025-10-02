import { ErrorResponse } from "../../common/base.type";

export interface TenantResponse {
  id?: number;
  name?: string;
  subdomain?: string;
  type?: Type;
  businessModel?: TenantBusinessModel;
  stage?: Stage;
  status?: Status;
  tier?: Tier;
  apiKey?: string;
  companyEmailAddress?: string;
  companyHoAddress?: string;
  companyPhoneNumber?: string;
  logoUrl?: string;
  representativeName?: string;
  solutionCode?: Solution;
  createdBy?: string;
  createdByUsername?: string;
  registeredAt?: string;
  effectedAt?: string;
  expiryAt?: string;
  createdAt?: string;
}

export interface CreateTenantOutput {
  id?: number;
  code?: string;
  message?: string;
  name?: string;
  stage?: string;
  status?: string;
  subdomain?: string;
  type?: string;
  createdAt?: string;
}

export type OffboardTenantOutput = CreateTenantOutput;
export type OffboardTenantResponseUnion = OffboardTenantOutput | ErrorResponse;

export interface TenantApiKeyOutput {
  apiKey?: string;
  id?: number;
  name?: string;
}

export type TenantApiKeyResponseUnion = TenantApiKeyOutput | ErrorResponse;

export interface ActiveTenantOutput {
  data?: string;
}
export type ActiveTenantResponseUnion = ActiveTenantOutput | ErrorResponse;

export interface DeactivateTenantOutput {
  data?: string;
}
export type DeactivateTenantResponseUnion =
  | DeactivateTenantOutput
  | ErrorResponse;

export interface GetTenantApiKeyInput {
  tenantId: number;
  password: string;
  clientType: string;
}

export interface TenantListResponse {
  tenants?: TenantResponse[];
  total?: number;
  page?: number;
  limit?: number;
}

export type TenantResponseUnion = TenantResponse | ErrorResponse;
export type CreateTenantResponseUnion = CreateTenantOutput | ErrorResponse;
export type TenantListResponseUnion = TenantListResponse | ErrorResponse;

export interface TenantStageTransitionHistoryResponse {
  id?: string;
  tenant_id?: string;
  stage?: string;
  data?: any;
  auditColumns?: {
    createdAt?: string;
    updatedAt?: string;
    createdBy?: string;
    updatedBy?: string;
  };
}

export interface TenantStageTransitionHistoryListResponse {
  histories?: TenantStageTransitionHistoryResponse[];
  total?: number;
  page?: number;
  limit?: number;
}

export type TenantStageTransitionHistoryResponseUnion =
  | TenantStageTransitionHistoryResponse
  | ErrorResponse;
export type TenantStageTransitionHistoryListResponseUnion =
  | TenantStageTransitionHistoryListResponse
  | ErrorResponse;

export interface TenantUserResponse {
  id?: number;
  tenantId?: number;
  tenantSubscriptionId?: number;
  userName?: string | null;
  fullName?: string;
  phoneNumber?: string;
  emailAddress?: string;
  roleCode?: string;
  avatarUrl?: string;
  roleId?: number;
  status?: TenantUserStatus;
  loginMethod?: LoginMethod;
  createdBy?: string;
  updatedBy?: string;
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string | null;
}

export interface TenantUserListResponse {
  tenantUsers?: TenantUserResponse[];
  total?: number;
  page?: number;
  limit?: number;
}

export type TenantUserResponseUnion = TenantUserResponse | ErrorResponse;
export type TenantUserListResponseUnion =
  | TenantUserListResponse
  | ErrorResponse;

export interface PredefinedSaasRoleResponse {
  id?: string;
  code?: string;
  auditColumns?: {
    createdAt?: string;
    updatedAt?: string;
    createdBy?: string;
    updatedBy?: string;
  };
}

export interface PredefinedSaasRoleListResponse {
  predefinedSaasRoles?: PredefinedSaasRoleResponse[];
  total?: number;
  page?: number;
  limit?: number;
}

export type PredefinedSaasRoleResponseUnion =
  | PredefinedSaasRoleResponse
  | ErrorResponse;
export type PredefinedSaasRoleListResponseUnion =
  | PredefinedSaasRoleListResponse
  | ErrorResponse;

export interface SearchTenantsInput {
  page?: number;
  size?: number;
  endTo?: string;
  name?: string;
  stages?: Stage[];
  startFrom?: string;
  statuses?: Status[];
  tiers?: Tier[];
  sort?: string;
}

export interface SearchTenantsApiResponse {
  data?: any[];
  page?: {
    number: number;
    size: number;
    numberOfElements: number;
    totalPages: number;
    totalElements: number;
    first: boolean;
    last: boolean;
  };
}

export enum Solution {
  LMS = "LMS",
  SMS = "SMS",
  TUMS = "TUMS",
  TEMS = "TEMS",
}

export enum TenantBusinessModel {
  OPEN_SCHOOL = "OPEN_SCHOOL",
  PRIVATE_SCHOOL = "PRIVATE_SCHOOL",
  EDU_CENTER = "EDU_CENTER",
  INDIVIDUAL = "INDIVIDUAL",
}

export enum Tier {
  FREE = "FREE",
  STANDARD = "STANDARD",
  GOLD = "GOLD",
  ENTERPRISE = "ENTERPRISE",
}

export enum Type {
  SCHOOL = "SCHOOL",
  EDUCATION_CENTER = "EDUCATION_CENTER",
  INDIVIDUAL = "INDIVIDUAL",
}

export enum Stage {
  PROCUREMENT = "PROCUREMENT",
  PROVISIONED = "PROVISIONED",
  OPEN = "OPEN",
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  DELETED = "DELETED",
}

export enum Status {
  PROVISIONING = "PROVISIONING",
  PROVISIONED = "PROVISIONED",
  AWAITING_ACTIVATION = "AWAITING_ACTIVATION",
  ACTIVATING = "ACTIVATING",
  ACTIVATED = "ACTIVATED",
  DEACTIVATING = "DEACTIVATING",
  DEACTIVATED = "DEACTIVATED",
  OFFBOARDING = "OFFBOARDING",
  OFFBOARDED = "OFFBOARDED",
}

export interface CreateTenantInput {
  name: string; // [0, 255] characters, matches ^[a-zA-Z0-9À-ỹ\s]+$
  type?: Type; // SCHOOL, EDU_CENTER, INDIVIDUAL
  subdomain: string; // [0, 63] characters, matches ^(?!-)[a-zA-Z0-9-]{1,63}(?<!-)$
  logoUrl?: string;
  representativeName: string; // ≥ 1 characters
  companyPhoneNumber: string; // ≥ 1 characters, matches ^0[0-9]{9}$
  companyEmailAddress: string; // ≥ 1 characters
  companyHoAddress: string; // ≥ 1 characters
  expirationTime?: string; // date-time
  solution?: Solution; // LMS, SMS, TUMS, TEMS
  startTime?: string; // date-time
  tenantBusinessModel?: TenantBusinessModel;
  tier?: Tier; // FREE, STANDARD, GOLD, ENTERPRISE
}

export enum TenantUserStatus {
  PENDING_ACTIVATION = "PENDING_ACTIVATION",
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  DELETED = "DELETED",
}

export enum LoginMethod {
  EMAIL = "EMAIL",
  PHONE = "PHONE",
}

export interface CreateTenantUserInput {
  avatarUrl?: string;
  emailAddress: string;
  fullName?: string;
  phoneNumber?: string;
  roleCode?: string;
  roleId?: number;
  tenantId: number;
  tenantSubscriptionId?: number;
  loginMethod?: LoginMethod;
}

export interface SearchTenantUsersInput {
  searchText?: string;
  tenantId?: number;
  startAt?: string;
  endAt?: string;
  page?: number;
  size?: number;
  sort?: string;
}

export interface UpdateTenantUserInput {
  avatarUrl?: string;
  emailAddress?: string;
  fullName?: string;
  phoneNumber?: string;
  roleCode?: string;
  roleId?: number;
}

export interface UpdateTenantInput {
  businessModel?: TenantBusinessModel;
  companyEmailAddress?: string;
  companyHoAddress?: string;
  companyPhoneNumber?: string;
  logoUrl?: string;
  name?: string;
  representativeName?: string;
  type?: Type;
}

export interface UpdateTenantOutput {
  businessModel?: TenantBusinessModel;
  companyEmailAddress?: string;
  companyHoAddress?: string;
  companyPhoneNumber?: string;
  id?: number;
  logoUrl?: string;
  name?: string;
  representativeName?: string;
  type?: Type;
}

export type UpdateTenantResponseUnion = UpdateTenantOutput | ErrorResponse;
