import { logger } from '@/config/logger';
import ApiClient from '@/utils/apiClient';
import { Context } from '@/graphql/common/base.type';
import { env } from '@/config/env';
import { handleApiError } from '@/utils/errors';
import { CalculateOrderTotalOutput, CreateOrderInput, CreateOrderOutput, GetSuggestionFoodInput, SuggestionFood } from './order.type';

export const createOrder = async (
  context: Context,
  input: CreateOrderInput
): Promise<CreateOrderOutput | undefined> => {
  try {
    const res = await ApiClient({
      baseURL: env.API_SERVICE_ENDPOINT,
      url: '/order/app/v1/orders',
      method: 'post',
      data: input,
    });

    logger.info('Order created:', res.data);

    return {
      __typename: 'CreateOrderOutput',
      id: res.data.data,
    } as CreateOrderOutput;
  } catch (error: any) {
    handleApiError(error, 'Create order');
  }
};

export const calculateOrderTotal = async (
  context: Context,
  input: CreateOrderInput
): Promise<CalculateOrderTotalOutput | undefined> => {
  try {
    const res = await ApiClient({
      baseURL: env.API_SERVICE_ENDPOINT,
      url: '/order/app/v1/orders/payment-detail',
      method: 'post',
      data: input,
    });

    logger.info('Order total calculated:', res.data);

    return {
      __typename: 'CalculateOrderTotalOutput',
      ...res.data.data,
    } as CalculateOrderTotalOutput;
  } catch (error: any) {
    handleApiError(error, 'Calculate order total');
  }
};

export const getSuggestionFood = async (
  context: Context,
  input: GetSuggestionFoodInput
): Promise<SuggestionFood[] | undefined> => {
  try {
    const res = await ApiClient({
      baseURL: env.API_SERVICE_ENDPOINT,
      url: `/restaurant/v1/app/restaurant/food/${input.id}/suggestion-foods`,
      method: 'get',
    });

    logger.info('Suggestion foods retrieved:', res.data);

    // Return the array directly without __typename since it's not a union type
    return res.data.data as SuggestionFood[];
  } catch (error: any) {
    handleApiError(error, 'Get suggestion food');
  }
};
