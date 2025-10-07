import { logger } from '@/config/logger';
import ApiClient from '@/utils/apiClient';
import { Context } from '@/graphql/common/base.type';
import { env } from '@/config/env';
import { handleApiError } from '@/utils/errors';
import { CreateVatInput, CreateVatOutput, VatDetailOutput } from './vat.type';

export const createVat = async (
  context: Context,
  input: CreateVatInput
): Promise<any | undefined> => {
  try {
    const vatData = {
      ...input,
    };

    const res = await ApiClient({
      baseURL: env.API_SERVICE_ENDPOINT,
      url: '/restaurant/v1/vat',
      method: 'post',
      data: vatData,
    });

    logger.info('VAT created:', res.data);

    return {
      __typename: 'CreateVatOutput',
      ...res,
    };
  } catch (error: any) {
    handleApiError(error, 'Create VAT');
  }
};

export const getVatDetail = async (
  context: Context,
  vatId: number
): Promise<VatDetailOutput | undefined> => {
  try {
    const res = await ApiClient({
      baseURL: env.API_SERVICE_ENDPOINT,
      url: `/restaurant/v1/vat/${vatId}`,
      method: 'get',
    });

    logger.info('VAT detail retrieved:', res.data);

    return {
      __typename: 'VatDetailOutput',
      data: res.data?.data || res.data,
    } as VatDetailOutput;
  } catch (error: any) {
    handleApiError(error, `Get VAT detail for ID ${vatId}`);
  }
};
