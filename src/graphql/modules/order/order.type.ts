import { ErrorResponse } from '../../common/base.type';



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
  latitude: number;
  longitude: number;
  noteAddress: string;
  type: string;
  distanceText: string;
  distanceValue: number;
}
export interface AdditionalItems {
  additionalId: number;
  quantity: number;
  additionalType: string;
  note: string;
}
// Food Item Interface
export interface FoodItem {
  restaurantFoodId: number;
  quantity: number;
  note: string;
  additionalItems: AdditionalItems[];
}

// Order Details Interface
export interface OrderDetails {
  typeBusiness: TypeBusiness;
  restaurantId: number;
  brandId: number;
  restaurantName: string;
  foodItems: FoodItem[];
}

// Payment Info Interface
export interface PaymentInfo {
  partnerCode: string;
  paymentMethod: string;
  cardTokenId: number;
  cardName: string;
  cardNumber: string;
}

// Input Types
export interface CreateOrderInput {
  type: OrderType;
  fullName: string;
  phoneNumber: string;
  addressInfo: AddressInfo;
  deliveryMethod: string;
  deliveryType: string;
  hasOrderTaker: boolean;
  enableVatExport: boolean;
  paymentInfo: PaymentInfo;
  restaurantId: number;
  restaurantName: string;
  brandId: number;
  typeBusiness: TypeBusiness;
  order: OrderDetails;
  shippingFee: number;
  peakSurcharge: number;
}

// Output Types
export interface CreateOrderOutput {
  id: number;
}

export interface CalculateOrderTotalOutput {
  restaurantId: number;
  typeBusiness: string;
  totalOrderAmount: number;
  discount: number;
  amountAfterDiscount: number;
  vat: number;
  usedEatsModePoints: number;
  shippingFee: number;
  peakSurcharge: number;
  deliveryDistance: string;
  totalAmountToPay: number;
  totalPaymentToRestaurant: number;
  totalVirtualRestaurantPayout: number;
}

// Suggestion Food Types
export interface SuggestionFood {
  id: number;
  restaurantFoodId: number;
  restaurantId: number;
  name: string;
  code: string;
  englishName: string | null;
  imageUrl: string[];
  priceBeforeTax: number;
  vat: number;
  soldQuantity: number | null;
}

export interface GetSuggestionFoodInput {
  id: number;
}

// Response Union Types
export type CreateOrderResponse = CreateOrderOutput | ErrorResponse;
