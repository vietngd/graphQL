import { gql } from "apollo-server";
import { baseTypeDefs } from "../../common/base.schema";

export const typeDefs = gql`
  ${baseTypeDefs}

 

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
    address: String
    addressLine: String
    gate: String
    latitude: Float
    longitude: Float
  }

  # Food Item Type
  type FoodItem {
    restaurantFoodId: Int
    quantity: Int
    additionalItems: [String]
  }

  # Order Details Type
  type OrderDetails {
    typeBusiness: TypeBusiness
    restaurantId: Int
    brandId: Int
    restaurantName: String
    foodItems: [FoodItem]
  }

  # Payment Info Type
  type PaymentInfo {
    partnerCode: String
    paymentMethod: String
  }

  # Input Types
  input AddressInfoInput {
    address: String
    addressLine: String
    gate: String
    latitude: Float
    longitude: Float
    noteAddress: String
    type: String
    distanceText: String
    distanceValue: Float
  }

  input AdditionalItemsInput {
     additionalId: Int
     quantity: Int
     additionalType: String
     note: String
}

  input FoodItemInput {
    restaurantFoodId: Int
    quantity: Int
    note: String
    additionalItems: [AdditionalItemsInput]
  }

  input OrderDetailsInput {
    typeBusiness: TypeBusiness
    restaurantId: Int
    brandId: Int
    restaurantName: String
    foodItems: [FoodItemInput]
  }

  input PaymentInfoInput {
    partnerCode: String
    paymentMethod: String
    cardTokenId: Int
    cardName: String
    cardNumber: String
  }

  input CreateOrderInput {
    type: OrderType
    fullName: String
    phoneNumber: String
    addressInfo: AddressInfoInput
    deliveryMethod: String
    deliveryType: String
    hasOrderTaker: Boolean
    enableVatExport: Boolean
    paymentInfo: PaymentInfoInput
    restaurantId: Int
    restaurantName: String
    brandId: Int
    typeBusiness: TypeBusiness
    order: OrderDetailsInput
    shippingFee: Float
    peakSurcharge: Float
  }

  input GetSuggestionFoodInput {
    id: Int!
  }

  # Output Types
  type CreateOrderOutput {
    id: Int
  }

  type CalculateOrderTotalOutput {
    restaurantId: Int
    typeBusiness: String
    totalOrderAmount: Float
    discount: Float
    amountAfterDiscount: Float
    vat: Float
    usedEatsModePoints: Float
    shippingFee: Float
    peakSurcharge: Float
    deliveryDistance: String
    totalAmountToPay: Float
    totalPaymentToRestaurant: Float
    totalVirtualRestaurantPayout: Float
  }

  # Suggestion Food Type
  type SuggestionFood {
    id: Int
    restaurantFoodId: Int
    restaurantId: Int
    name: String
    code: String
    englishName: String
    imageUrl: [String]
    priceBeforeTax: Float
    vat: Float
    soldQuantity: Int
  }

  # Response Union Types
  union CreateOrderResponse = CreateOrderOutput | ErrorResponse
  union CalculateOrderTotalResponse = CalculateOrderTotalOutput | ErrorResponse
  # Namespaced mutations for order
  type OrderMutations {
    createOrder(input: CreateOrderInput!): CreateOrderResponse!
    calculateOrderTotal(input: CreateOrderInput!): CalculateOrderTotalResponse!
  }

  # Namespaced queries for order
  type OrderQueries {
    getSuggestionFood(input: GetSuggestionFoodInput!): [SuggestionFood]!
  }

  # Expose order namespace on root types
  type Query {
    order: OrderQueries!
  }

  type Mutation {
    order: OrderMutations!
  }
`;
