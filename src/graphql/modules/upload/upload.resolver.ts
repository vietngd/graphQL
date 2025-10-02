import { Context } from "../../common/base.type";
import { logger } from "../../../config/logger";
import {
  presignUrl,
  multipartStartUpload,
  multipartPresignUrl,
  multipartCompleteUpload,
} from "./upload.service";
import { PresignUrlInput, MultipartCompleteUploadInput } from "./upload.type";

export const resolvers = {
  Query: {},

  Mutation: {
    upload: () => ({}),
  },

  UploadMutations: {
    presignUrl: async (
      _: any,
      { input }: { input: PresignUrlInput },
      context: Context
    ) => {
      try {
        logger.info("Upload.Mutation.presignUrl: requested");
        const result = await presignUrl(context, input);
        logger.info("Upload.Mutation.presignUrl: success");
        return result;
      } catch (error: any) {
        logger.error(`Upload.Mutation.presignUrl: error: ${error.message}`);
        throw error;
      }
    },
    multipartStartUpload: async (
      _: any,
      { input }: { input: PresignUrlInput },
      context: Context
    ) => {
      try {
        logger.info("Upload.Mutation.multipartStartUpload: requested");
        const result = await multipartStartUpload(context, input);
        logger.info("Upload.Mutation.multipartStartUpload: success");
        return result;
      } catch (error: any) {
        logger.error(
          `Upload.Mutation.multipartStartUpload: error: ${error.message}`
        );
        throw error;
      }
    },
    multipartPresignUrl: async (
      _: any,
      {
        input,
      }: { input: { filePath: string; partNumber: number; uploadId: string } },
      context: Context
    ) => {
      try {
        logger.info("Upload.Mutation.multipartPresignUrl: requested");
        const result = await multipartPresignUrl(context, input);
        logger.info("Upload.Mutation.multipartPresignUrl: success");
        return result;
      } catch (error: any) {
        logger.error(
          `Upload.Mutation.multipartPresignUrl: error: ${error.message}`
        );
        throw error;
      }
    },
    multipartCompleteUpload: async (
      _: any,
      { input }: { input: MultipartCompleteUploadInput },
      context: Context
    ) => {
      try {
        logger.info("Upload.Mutation.multipartCompleteUpload: requested");
        const result = await multipartCompleteUpload(context, input);
        logger.info("Upload.Mutation.multipartCompleteUpload: success");
        return result;
      } catch (error: any) {
        logger.error(
          `Upload.Mutation.multipartCompleteUpload: error: ${error.message}`
        );
        throw error;
      }
    },
  },
};
