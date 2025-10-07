import { ErrorResponse } from '../../common/base.type';

// Order Status Enum
export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  PROCESSING = 'PROCESSING',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED',
}

// Business Type Enum
export enum TypeBusiness {
  RESTAURANT = 'RESTAURANT',
  VIRTUAL = 'VIRTUAL',
  ARTIST = 'ARTIST',
  USER = 'USER',
}

// Order Type Enum
export enum OrderType {
  IMMEDIATE_DELIVERY = 'IMMEDIATE_DELIVERY',
  CONSOLIDATION = 'CONSOLIDATION',
  SUB_CONSOLIDATION = 'SUB_CONSOLIDATION',
  SCHEDULED_PICKUP = 'SCHEDULED_PICKUP',
}

// Payment Method Enum
export enum PaymentMethod {
  CASH = 'CASH',
  INTERCARD = 'INTERCARD',
  DOMESTIC = 'DOMESTIC',
  MOBILEBANKING = 'MOBILEBANKING',
}

// Address Info Interface
export interface AddressInfo {
  address: string;
  addressLine: string;
  gate: string;
  noteAddress: string;
  type: string;
  distanceText: string;
  distanceValue: number;
  latitude: number;
  longitude: number;
}

// Tips Interface
export interface Tips {
  destination: string;
  amount: number;
}

// Payment Info Interface
export interface PaymentInfo {
  cardTokenId: number;
  cardName: string;
  cardNumber: string;
  partnerCode: string;
  paymentMethod: string;
}

// Input Types
export interface CreateOrderInput {
  restaurantId: number;
  brandId: number;
  typeBusiness: TypeBusiness;
  restaurantName: string;
  type: OrderType;
  fullName: string;
  phoneNumber: string;
  address: string;
  addressInfo: AddressInfo;
  deliveryMethod: string;
  deliveryType: string;
  shippingFee: number;
  peakSurcharge: number;
  paymentMethod: PaymentMethod;
  paymentTransactionType: string;
  note: string;
  hasOrderTaker: boolean;
  enableVatExport: boolean;
  tips: Tips[];
  paymentInfo: PaymentInfo;
}

// Output Types
export interface CreateOrderOutput {
  id: number;
  orderNumber: string;
  status: OrderStatus;
  totalAmount: number;
  createdAt: string;
}

// Response Union Types
export type CreateOrderResponse = CreateOrderOutput | ErrorResponse;
