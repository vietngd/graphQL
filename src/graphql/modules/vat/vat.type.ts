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

// Output Types
export interface CreateVatOutput {
  id: number;
  name: string;
  rate: number;
  description: string;
  isDefault: boolean;
  note: string;
  isActive: boolean;
  createdAt: string;
}

export interface VatDetailOutput {
  data: Vat;
}

// Response Union Types
export type CreateVatResponse = CreateVatOutput | ErrorResponse;
export type VatDetailResponse = VatDetailOutput | ErrorResponse;
