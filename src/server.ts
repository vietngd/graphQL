import "tsconfig-paths/register";
import express from "express";
import { ApolloServer } from "@apollo/server";
import { makeExecutableSchema } from "@graphql-tools/schema";
import { expressMiddleware } from "@apollo/server/express4";
import { ApolloServerPluginDrainHttpServer } from "@apollo/server/plugin/drainHttpServer";
import { createContext } from "@/middleware/context.middleware";
import { clearContext } from "@/utils/contextStore";
import { createServer } from "http";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
dotenv.config();

import { typeDefs, resolvers } from "@/graphql";
import { logger } from "@/config/logger";
import { env } from "@/config/env";
import { isValidationError } from "@/utils/errors";
import { ErrorResponse } from "@/graphql/common/base.type";
import { ERROR_CODES, HTTP_STATUS_CODES } from "@/utils/constants";
import { corsOptions } from "@/config/cors";

async function startServer() {
  const app = express();
  const httpServer = createServer(app);

  // Create schema
  const schema = makeExecutableSchema({
    typeDefs,
    resolvers,
  });

  // Create Apollo Server
  const server = new ApolloServer({
    schema,
    introspection: env.NODE_ENV !== "production",
    plugins: [
      ApolloServerPluginDrainHttpServer({ httpServer }),
      {
        requestDidStart: async () => ({
          willSendResponse: async ({ response }: { response: any }) => {
            const rootData = (response.body?.singleResult?.data ||
              {}) as Record<string, any>;
            const error = (response.body?.singleResult?.errors || [])[0] as any;
            // Derive appropriate HTTP status from multiple possible sources
            let derivedStatus: number | undefined;

            // Helper: recursively search for an ErrorResponse-like object within GraphQL data
            const findErrorPayload = (node: any): ErrorResponse | undefined => {
              if (!node || typeof node !== "object") return undefined;

              // Heuristics: GraphQL union often exposes __typename === 'ErrorResponse'
              const looksLikeErrorResponse =
                node?.__typename === "ErrorResponse" ||
                typeof node?.statusCode !== "undefined" ||
                typeof node?.error?.status === "number" ||
                (node?.code && node?.message && !node?.data);

              if (looksLikeErrorResponse) return node as ErrorResponse;

              for (const value of Object.values(node)) {
                const found = findErrorPayload(value);
                if (found) return found;
              }
              return undefined;
            };

            const data = findErrorPayload(rootData) as
              | ErrorResponse
              | undefined;

            // 1) Prefer explicit numeric statusCode in payload
            if (typeof (data as any)?.statusCode === "number") {
              derivedStatus = (data as any).statusCode as unknown as number;
            }

            // 2) Map string statusCode like "UNAUTHORIZED" -> 401
            if (
              !derivedStatus &&
              typeof (data as any)?.statusCode === "string"
            ) {
              const codeKey = (
                (data as any).statusCode as string
              ).toUpperCase();
              derivedStatus = (HTTP_STATUS_CODES as any)[codeKey];
            }

            // 3) Use nested error.status from downstream services
            if (
              !derivedStatus &&
              typeof (data as any)?.error?.status === "number"
            ) {
              derivedStatus = (data as any).error.status as number;
            }

            // 4) Some services may bubble up a top-level numeric status
            if (!derivedStatus && typeof (data as any)?.status === "number") {
              derivedStatus = (data as any).status as number;
            }

            // 5) Fallback to mapping GraphQL error code via ERROR_CODES
            if (
              !derivedStatus &&
              Object.entries(ERROR_CODES).find(([key]) => key === error?.code)
            ) {
              derivedStatus =
                Object.entries(ERROR_CODES).find(
                  ([key]) => key === error?.code
                )?.[1] || ERROR_CODES.BAD_USER_INPUT;
            }

            if (derivedStatus) {
              response.http.status = derivedStatus;
            }
          },
        }),
      },
    ],
    formatError: (err) => {
      logger.error("GraphQL Error:", err);

      // Return the full error with all extensions preserved
      return {
        message: err.message,
        code: err.extensions?.code,
        path: err.path,
        extensions: err.extensions, // Preserve all extensions including our detailed data
      };
    },
  });

  await server.start();

  app.use(
    helmet({
      contentSecurityPolicy: env.NODE_ENV === "production" ? undefined : false,
    })
  );

  app.use(cors(corsOptions));

  app.use(express.json({ limit: env.BODY_PARSER_LIMIT }));
  app.use(express.urlencoded({ extended: true }));

  // GraphQL endpoint
  app.use(
    "/graphql",
    expressMiddleware(server, {
      context: createContext,
    })
  );

  // Middleware để clear context sau mỗi request
  app.use((req, res, next) => {
    res.on("finish", () => {
      clearContext();
    });
    next();
  });

  // Error handling middleware
  app.use((error: any, req: any, res: any, next: any) => {
    logger.error("Unhandled error:", error);

    if (isValidationError(error)) {
      return res.status(400).json({
        error: error.message,
      });
    }

    res.status(500).json({
      error:
        process.env.NODE_ENV === "production"
          ? "Internal server error"
          : error.message,
    });
  });

  // Health check endpoint
  app.get("/check-env", (req, res) => {
    res.json(env.NODE_ENV === "production" ? {} : env);
  });

  app.get("/health", (req, res) => {
    res.json({
      status: "ok",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      env: env.NODE_ENV === "production" ? {} : env,
    });
  });

  const PORT = env.PORT || 4000;

  httpServer.listen(PORT, () => {
    logger.info(`🚀 Server ready at http://localhost:${PORT}/graphql`);
  });
}

startServer().catch((error) => {
  logger.error("Failed to start server:", error);
  process.exit(1);
});
