import { ErrorResponse } from '../../common/base.type';

// VAT Interface
export interface Vat {
  id?: number;
  name: string;
  rate: number;
  description: string;
  isDefault: boolean;
  note: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// Input Types
export interface CreateVatInput {
  name: string;
  rate: number;
  description: string;
  isDefault: boolean;
  note: string;
  isActive: boolean;
}

export interface VatDetailOutput {
  data: Vat;
}

// Response Union Types
export type CreateVatResponse = any | ErrorResponse;
export type VatDetailResponse = VatDetailOutput | ErrorResponse;
