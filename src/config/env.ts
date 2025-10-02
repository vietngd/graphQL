import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  PORT: z.string().default("4000"),
  TENANT_SERVICE_ENDPOINT: z
    .string()
    .default("https://swagger-dev.nonprod.authenticeducationhub.net"),
  ONBOARDING_SERVICE_ENDPOINT: z
    .string()
    .default("https://swagger-dev.nonprod.authenticeducationhub.net"),
  FILE_STORAGE_ENDPOINT: z
    .string()
    .default("https://swagger-dev.nonprod.authenticeducationhub.net"),
  API_SERVICE_ENDPOINT: z
    .string()
    .default("https://swagger-dev.nonprod.authenticeducationhub.net"),
  BODY_PARSER_LIMIT: z.string().default("10mb"),
});

export const env = envSchema.parse(process.env);
