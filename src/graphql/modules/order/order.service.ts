import { logger } from '@/config/logger';
import ApiClient from '@/utils/apiClient';
import { Context } from '@/graphql/common/base.type';
import { env } from '@/config/env';
import { handleApiError } from '@/utils/errors';
import { CalculateOrderTotalOutput, CreateOrderInput, CreateOrderOutput } from './order.type';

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
