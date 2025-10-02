import { ErrorResponse } from "../../common/base.type";

export enum FileType {
  IMAGE = "IMAGE",
  VIDEO = "VIDEO",
  AUDIO = "AUDIO",
  DOCUMENT = "DOCUMENT",
}

export interface PresignUrlInput {
  contentType: string;
  fileName: string;
  fileSize: number;
  fileType: FileType;
}

export interface PresignUrlOutput {
  data?: PresignedData;
}

export type PresignUrlResponseUnion = PresignUrlOutput | ErrorResponse;

export interface PresignedData {
  id?: number;
  fileName?: string;
  filePath?: string;
  preSignedUrl?: string;
  contentType?: string;
  fileSize?: number;
  fileType?: FileType;
  expiredTime?: string;
}

export interface MultipartCompleteUploadPart {
  etag: string;
  partNumber: number;
}

export interface MultipartPresignUrlInput {
  filePath: string;
  partNumber: number;
  uploadId: string;
}

export interface MultipartCompleteUploadInput {
  filePath: string;
  fileType: FileType;
  id: number;
  parts: MultipartCompleteUploadPart[];
  uploadId: string;
}
