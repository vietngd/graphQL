import { gql } from "apollo-server";
import { baseTypeDefs } from "../../common/base.schema";

export const typeDefs = gql`
  ${baseTypeDefs}

  enum FileType {
    IMAGE
    VIDEO
    AUDIO
    DOCUMENT
  }

  input PresignUrlInput {
    contentType: String!
    fileName: String!
    fileSize: Int!
    fileType: FileType!
  }

  type PresignedData {
    id: Int
    fileName: String
    filePath: String
    preSignedUrl: String
    contentType: String
    fileSize: Int
    fileType: FileType
    expiredTime: String
  }

  type PresignUrlOutput {
    data: PresignedData
  }

  union PresignUrlResponse = PresignUrlOutput | ErrorResponse

  input MultipartStartUploadInput {
    contentType: String!
    fileName: String!
    fileSize: Int!
    fileType: FileType!
  }

  type MultipartStartUploadOutput {
    data: JSON
  }

  union MultipartStartUploadResponse =
      MultipartStartUploadOutput
    | ErrorResponse

  # Namespaced mutations for upload
  type UploadMutations {
    presignUrl(input: PresignUrlInput!): PresignUrlResponse!
    multipartStartUpload(
      input: MultipartStartUploadInput!
    ): MultipartStartUploadResponse!
    multipartPresignUrl(
      input: MultipartPresignUrlInput!
    ): MultipartPresignUrlResponse!
    multipartCompleteUpload(
      input: MultipartCompleteUploadInput!
    ): MultipartCompleteUploadResponse!
  }

  # Expose upload namespace on root Mutation
  type Mutation {
    upload: UploadMutations!
  }

  input MultipartPresignUrlInput {
    filePath: String!
    partNumber: Int!
    uploadId: String!
  }

  type MultipartPresignUrlOutput {
    data: String
  }

  union MultipartPresignUrlResponse = MultipartPresignUrlOutput | ErrorResponse

  input MultipartCompleteUploadPartInput {
    etag: String!
    partNumber: Int!
  }

  input MultipartCompleteUploadInput {
    filePath: String!
    fileType: FileType!
    id: Int!
    parts: [MultipartCompleteUploadPartInput!]!
    uploadId: String!
  }

  type MultipartCompleteData {
    errorMessage: String
    etag: String
    filePath: String
    fileUrl: String
    id: Int
    successful: Boolean
  }

  type MultipartCompleteUploadOutput {
    data: MultipartCompleteData
  }

  union MultipartCompleteUploadResponse =
      MultipartCompleteUploadOutput
    | ErrorResponse
`;
