import { gql } from "apollo-server";
import { baseTypeDefs } from "../../common/base.schema";

export const typeDefs = gql`
  ${baseTypeDefs}

  # Order Status Enum
  enum OrderStatus {
    PENDING
    CONFIRMED
    PROCESSING
    SHIPPED
    DELIVERED
    CANCELLED
    REFUNDED
  }

  # Business Type Enum
  enum TypeBusiness {
    RESTAURANT
    VIRTUAL
    ARTIST
    USER
  }

  # Order Type Enum
  enum OrderType {
    IMMEDIATE_DELIVERY
    CONSOLIDATION
    SUB_CONSOLIDATION
    SCHEDULED_PICKUP
  }

  # Payment Method Enum
  enum PaymentMethod {
    CASH
    INTERCARD
    DOMESTIC
    MOBILEBANKING
  }

  # Address Info Type
  type AddressInfo {
    address: String!
    addressLine: String!
    gate: String!
    noteAddress: String!
    type: String!
    distanceText: String!
    distanceValue: Int!
    latitude: Float!
    longitude: Float!
  }

  # Tips Type
  type Tips {
    destination: String!
    amount: Float!
  }

  # Payment Info Type
  type PaymentInfo {
    cardTokenId: Int!
    cardName: String!
    cardNumber: String!
    partnerCode: String!
    paymentMethod: String!
  }

  # Input Types
  input AddressInfoInput {
    address: String!
    addressLine: String!
    gate: String!
    noteAddress: String!
    type: String!
    distanceText: String!
    distanceValue: Int!
    latitude: Float!
    longitude: Float!
  }

  input TipsInput {
    destination: String!
    amount: Float!
  }

  input PaymentInfoInput {
    cardTokenId: Int!
    cardName: String!
    cardNumber: String!
    partnerCode: String!
    paymentMethod: String!
  }

  input CreateOrderInput {
    restaurantId: Int!
    brandId: Int!
    typeBusiness: TypeBusiness!
    restaurantName: String!
    type: OrderType!
    fullName: String!
    phoneNumber: String!
    address: String!
    addressInfo: AddressInfoInput!
    deliveryMethod: String!
    deliveryType: String!
    shippingFee: Float!
    peakSurcharge: Float!
    paymentMethod: PaymentMethod!
    paymentTransactionType: String!
    note: String!
    hasOrderTaker: Boolean!
    enableVatExport: Boolean!
    tips: [TipsInput!]!
    paymentInfo: PaymentInfoInput!
  }

  # Output Types
  type CreateOrderOutput {
    id: Int
    orderNumber: String
    status: OrderStatus
    totalAmount: Float
    createdAt: String
  }

  # Response Union Types
  union CreateOrderResponse = CreateOrderOutput | ErrorResponse

  # Namespaced mutations for order
  type OrderMutations {
    createOrder(input: CreateOrderInput!): CreateOrderResponse!
    calculateOrderTotal(input: CreateOrderInput!): CreateOrderResponse!
  }

  # Namespaced queries for order (placeholder)
  type OrderQueries {
    _placeholder: String
  }

  # Expose order namespace on root types
  type Query {
    order: OrderQueries!
  }

  type Mutation {
    order: OrderMutations!
  }
`;
