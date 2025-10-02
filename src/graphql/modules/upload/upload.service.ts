import { logger } from "../../../config/logger";
import { Context } from "../../common/base.type";
import ApiClient from "../../../utils/apiClient";
import { env } from "@/config/env";
import { handleApiError } from "../../../utils/errors";
import {
  PresignUrlInput,
  FileType,
  MultipartPresignUrlInput,
  MultipartCompleteUploadInput,
  MultipartCompleteUploadPart,
} from "./upload.type";

export const presignUrl = async (context: Context, input: PresignUrlInput) => {
  try {
    const res = await ApiClient({
      baseURL: env.API_SERVICE_ENDPOINT,
      url: "/ct-file-storage/api/v1/files-storage/presignedUrl?featureType=default",
      method: "post",
      data: input,
    });

    logger.info("Upload.presignUrl: success");
    let apiResponse = res.data;
    return {
      __typename: "PresignUrlOutput",
      data: apiResponse.data,
    } as any;
  } catch (error: any) {
    handleApiError(error, "Upload presign URL");
  }
};

export const multipartStartUpload = async (
  context: Context,
  input: PresignUrlInput
) => {
  try {
    const res = await ApiClient({
      baseURL: env.API_SERVICE_ENDPOINT,
      url: "/ct-file-storage/multi-part/start-upload?featureType=default",
      method: "post",
      data: input,
    });

    logger.info("Upload.multipartStartUpload: success");
    let apiResponse = res.data;
    return {
      __typename: "MultipartStartUploadOutput",
      data: apiResponse.data,
    } as any;
  } catch (error: any) {
    handleApiError(error, "Upload multipart start");
  }
};

export const multipartPresignUrl = async (
  context: Context,
  input: MultipartPresignUrlInput
) => {
  try {
    const res = await ApiClient({
      baseURL: env.API_SERVICE_ENDPOINT,
      url: "/ct-file-storage/multi-part/presign-url",
      method: "post",
      data: input,
    });

    logger.info("Upload.multipartPresignUrl: success");
    let apiResponse = res.data;
    return {
      __typename: "MultipartPresignUrlOutput",
      data: apiResponse.data,
    } as any;
  } catch (error: any) {
    handleApiError(error, "Upload multipart presign URL");
  }
};

export const multipartCompleteUpload = async (
  context: Context,
  input: MultipartCompleteUploadInput
) => {
  try {
    const res = await ApiClient({
      baseURL: env.API_SERVICE_ENDPOINT,
      url: "/ct-file-storage/multi-part/complete-upload?featureType=default",
      method: "post",
      data: input,
    });

    logger.info("Upload.multipartCompleteUpload: success");
    let apiResponse = res.data;
    return {
      __typename: "MultipartCompleteUploadOutput",
      data: apiResponse.data,
    } as any;
  } catch (error: any) {
    handleApiError(error, "Upload multipart complete");
  }
};
