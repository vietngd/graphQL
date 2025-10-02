# Hướng Dẫn Sử Dụng GraphQL trong Project

## 📋 Tổng Quan

Project này sử dụng **GraphQL** làm API layer với **Apollo Server** và **Node.js**. GraphQL cho phép client query dữ liệu một cách linh hoạt và hiệu quả.

## 🏗️ Cấu Trúc Project

```
src/graphql/
├── index.ts                 # Entry point chính của GraphQL
├── common/                  # Các component chung
│   ├── base.schema.ts      # Schema cơ bản (ErrorResponse, DateTime, etc.)
│   ├── base.service.ts     # Base service cho API calls
│   └── base.type.ts        # Types cơ bản
└── modules/                # Các module chức năng
    └── auth/               # Module xác thực
        ├── auth.schema.ts  # GraphQL schema definitions
        ├── auth.resolver.ts# GraphQL resolvers
        ├── auth.service.ts # Business logic & API calls
        ├── auth.type.ts    # TypeScript interfaces
        └── index.ts        # Module exports
```

## 🚀 Cách Thêm Module Mới

### Bước 1: Tạo Module Structure

```bash
mkdir src/graphql/modules/your-module
cd src/graphql/modules/your-module
```

### Bước 2: Tạo Các File Cần Thiết

#### 1. **your-module.type.ts** - Định nghĩa Types

```typescript
import { ErrorResponse } from "../../common/base.type";

export interface CreateItemInput {
  name: string;
  description?: string;
}

export interface Item {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
}

export interface ItemOutput {
  data: Item;
}

export interface ItemListOutput {
  data: Item[];
  total: number;
  page: number;
  limit: number;
}

// Response types
export type ItemResponse = ItemOutput | ErrorResponse;
export type ItemListResponse = ItemListOutput | ErrorResponse;
```

#### 2. **your-module.service.ts** - Business Logic

```typescript
import { logger } from "../../../config/logger";
import ApiClient from "../../../utils/apiClient";

export const getItems = async (page?: number, limit?: number) => {
  try {
    // ApiClient tự động sử dụng contextStore để lấy headers
    const res = await ApiClient({
      url: "/api/v1/items",
      method: "get",
    });

    logger.info("Items retrieved:", res.data);

    return {
      __typename: "ItemListOutput",
      data: res.data?.data || [],
    } as any;
  } catch (error: any) {
    logger.error(`Get items failed: ${JSON.stringify(error)}`);
    return { __typename: "ErrorResponse", ...error.data } as any;
  }
};

export const createItem = async (input: any) => {
  try {
    // ApiClient tự động forward headers từ contextStore
    const res = await ApiClient({
      url: "/api/v1/items",
      method: "post",
      data: input,
    });

    logger.info("Item created:", res.data);

    return {
      __typename: "ItemOutput",
      data: res.data?.data || null,
    } as any;
  } catch (error: any) {
    logger.error(`Create item failed: ${JSON.stringify(error)}`);
    return { __typename: "ErrorResponse", ...error.data } as any;
  }
};

export const getItemById = async (id: string) => {
  try {
    const res = await ApiClient({
      url: `/api/v1/items/${id}`,
      method: "get",
    });

    logger.info("Item retrieved:", res.data);

    return {
      __typename: "ItemOutput",
      data: res.data?.data || null,
    } as any;
  } catch (error: any) {
    logger.error(`Get item failed: ${JSON.stringify(error)}`);
    return { __typename: "ErrorResponse", ...error.data } as any;
  }
};
```

#### 3. **your-module.schema.ts** - GraphQL Schema

```typescript
import { gql } from "apollo-server";
import { baseTypeDefs } from "../../common/base.schema";

export const typeDefs = gql`
  ${baseTypeDefs}

  type Item {
    id: ID!
    name: String!
    description: String
    createdAt: String!
  }

  type ItemOutput {
    data: Item
  }

  type ItemListOutput {
    data: [Item!]!
    total: Int
    page: Int
    limit: Int
  }

  input CreateItemInput {
    name: String!
    description: String
  }

  union ItemResponse = ItemOutput | ErrorResponse
  union ItemListResponse = ItemListOutput | ErrorResponse

  extend type Query {
    items(page: Int, limit: Int): ItemListResponse!
    item(id: ID!): ItemResponse!
  }

  extend type Mutation {
    createItem(input: CreateItemInput!): ItemResponse!
  }
`;
```

#### 4. **your-module.resolver.ts** - GraphQL Resolvers

```typescript
import { Context } from "../../common/base.type";
import { logger } from "../../../config/logger";
import { getItems, createItem, getItemById } from "./your-module.service";

export const resolvers = {
  Query: {
    items: async (
      _: any,
      { page, limit }: { page?: number; limit?: number },
      context: Context
    ) => {
      try {
        logger.info(`YourModule.Query.items: page=${page}, limit=${limit}`);
        const result = await getItems(page, limit);
        logger.info("YourModule.Query.items: success");
        return result;
      } catch (error: any) {
        logger.error(`YourModule.Query.items: error: ${error.message}`);
        throw error;
      }
    },

    item: async (_: any, { id }: { id: string }, context: Context) => {
      try {
        logger.info(`YourModule.Query.item: id=${id}`);
        const result = await getItemById(id);
        logger.info("YourModule.Query.item: success");
        return result;
      } catch (error: any) {
        logger.error(`YourModule.Query.item: error: ${error.message}`);
        throw error;
      }
    },
  },

  Mutation: {
    createItem: async (_: any, { input }: { input: any }, context: Context) => {
      try {
        logger.info("YourModule.Mutation.createItem: requested", input);
        const result = await createItem(input);
        logger.info("YourModule.Mutation.createItem: success");
        return result;
      } catch (error: any) {
        logger.error(`YourModule.Mutation.createItem: error: ${error.message}`);
        throw error;
      }
    },
  },
};
```

#### 5. **index.ts** - Module Exports

```typescript
import { typeDefs } from "./your-module.schema";
import { resolvers } from "./your-module.resolver";

export const yourModuleTypeDefs = typeDefs;
export const yourModuleResolvers = resolvers;
```

### Bước 3: Đăng Ký Module trong Main Index

Cập nhật `src/graphql/index.ts`:

```typescript
import { authResolvers, authTypeDefs } from "./modules/auth";
import { yourModuleResolvers, yourModuleTypeDefs } from "./modules/your-module";
import { mergeTypeDefs, mergeResolvers } from "@graphql-tools/merge";

export const typeDefs = mergeTypeDefs([
  authTypeDefs,
  yourModuleTypeDefs, // Thêm module mới
]);

export const resolvers = mergeResolvers([
  authResolvers,
  yourModuleResolvers, // Thêm module mới
]);
```

## 🔧 Các Khái Niệm Quan Trọng

### 1. **BaseService**

- Cung cấp `iamApi` instance để gọi REST API
- Tự động thêm headers cần thiết
- Xử lý timeout và error handling

### 2. **ErrorResponse Union Type**

- Tất cả response đều có thể trả về `ErrorResponse`
- Đảm bảo type safety và consistent error handling

### 3. **Logging**

- Sử dụng `logger` từ `src/config/logger.ts`
- Log tất cả request/response để debug

### 4. **Context**

- Chứa thông tin request (headers, user info, etc.)
- Truyền qua tất cả resolvers

## 📝 GraphQL Queries & Mutations

### 🔍 Query là gì?

**Query** trong GraphQL là cách để **đọc dữ liệu** từ server. Query cho phép client yêu cầu chính xác những dữ liệu cần thiết mà không lấy thừa thông tin.

#### Đặc điểm của Query:

- **Read-only**: Chỉ đọc dữ liệu, không thay đổi state
- **Có thể cache**: Kết quả có thể được cache để tối ưu performance
- **Parallel execution**: Nhiều query có thể chạy đồng thời
- **Field selection**: Client chọn chính xác fields cần thiết

#### Query Example

```graphql
query GetUser($id: ID!) {
  user(id: $id) {
    __typename
    ... on User {
      id
      email
      firstName
      lastName
      role
      isActive
      createdAt
    }
    ... on ErrorResponse {
      message
      statusCode
    }
  }
}
```

### 🔄 Mutation là gì?

**Mutation** trong GraphQL là cách để **thay đổi dữ liệu** trên server. Mutation cho phép client tạo, cập nhật, hoặc xóa dữ liệu.

#### Đặc điểm của Mutation:

- **Side effects**: Có thể thay đổi state của server
- **Sequential execution**: Mutations chạy tuần tự để tránh conflicts
- **Return data**: Có thể trả về dữ liệu sau khi thực hiện
- **Atomic operations**: Mỗi mutation là một operation hoàn chỉnh

#### Mutation Example

```graphql
mutation CreateUser($input: CreateUserInput!) {
  createUser(input: $input) {
    __typename
    ... on CreateUserOutput {
      id
      email
      firstName
      lastName
      createdAt
    }
    ... on ErrorResponse {
      message
      statusCode
    }
  }
}
```

### 🔄 So sánh Query vs Mutation

| Đặc điểm         | Query                | Mutation             |
| ---------------- | -------------------- | -------------------- |
| **Mục đích**     | Đọc dữ liệu          | Thay đổi dữ liệu     |
| **Execution**    | Parallel (song song) | Sequential (tuần tự) |
| **Caching**      | Có thể cache         | Không cache          |
| **Side Effects** | Không có             | Có thể có            |
| **Performance**  | Nhanh                | Chậm hơn             |
| **Idempotent**   | Có thể               | Tùy thuộc            |

### 📋 Các loại Query phổ biến

#### 1. **Simple Query** - Query đơn giản

```graphql
query {
  users {
    id
    name
    email
  }
}
```

#### 2. **Query với Parameters** - Query có tham số

```graphql
query GetUserById($userId: ID!) {
  user(id: $userId) {
    id
    name
    email
    posts {
      title
      content
    }
  }
}
```

#### 3. **Query với Fragments** - Query sử dụng fragments

```graphql
fragment UserInfo on User {
  id
  name
  email
  createdAt
}

query GetUsers {
  users {
    ...UserInfo
    posts {
      title
    }
  }
}
```

### 📋 Các loại Mutation phổ biến

#### 1. **Create Mutation** - Tạo mới

```graphql
mutation CreatePost($input: CreatePostInput!) {
  createPost(input: $input) {
    id
    title
    content
    author {
      name
    }
  }
}
```

#### 2. **Update Mutation** - Cập nhật

```graphql
mutation UpdatePost($id: ID!, $input: UpdatePostInput!) {
  updatePost(id: $id, input: $input) {
    id
    title
    content
    updatedAt
  }
}
```

#### 3. **Delete Mutation** - Xóa

```graphql
mutation DeletePost($id: ID!) {
  deletePost(id: $id) {
    success
    message
  }
}
```

### 🎯 Best Practices cho Query & Mutation

#### Query Best Practices:

1. **Chỉ lấy fields cần thiết** - Tránh over-fetching
2. **Sử dụng variables** - Để tái sử dụng query
3. **Implement pagination** - Cho list queries
4. **Sử dụng fragments** - Để tái sử dụng code

#### Mutation Best Practices:

1. **Return meaningful data** - Trả về dữ liệu hữu ích
2. **Handle errors gracefully** - Xử lý lỗi tốt
3. **Use input types** - Sử dụng input types cho parameters
4. **Validate input** - Validate dữ liệu đầu vào

### 🔧 Variables và Input Types

#### Variables

```graphql
# Query với variables
query GetUser($id: ID!, $includePosts: Boolean = false) {
  user(id: $id) {
    id
    name
    email
    posts @include(if: $includePosts) {
      title
      content
    }
  }
}
```

#### Input Types

```graphql
# Định nghĩa input type
input CreateUserInput {
  email: String!
  password: String!
  firstName: String!
  lastName: String!
  role: UserRole = USER
}

# Sử dụng input type trong mutation
mutation CreateUser($input: CreateUserInput!) {
  createUser(input: $input) {
    id
    email
    firstName
    lastName
  }
}
```

### 🚀 Advanced Features

#### 1. **Union Types** - Xử lý nhiều loại response

```graphql
union UserResponse = User | ErrorResponse

query GetUser($id: ID!) {
  user(id: $id) {
    __typename
    ... on User {
      id
      name
      email
    }
    ... on ErrorResponse {
      message
      statusCode
    }
  }
}
```

#### 2. **Interfaces** - Định nghĩa contract chung

```graphql
interface Node {
  id: ID!
}

type User implements Node {
  id: ID!
  name: String!
  email: String!
}

type Post implements Node {
  id: ID!
  title: String!
  content: String!
}
```

#### 3. **Directives** - Điều khiển execution

```graphql
query GetUser($id: ID!, $includeEmail: Boolean!) {
  user(id: $id) {
    id
    name
    email @include(if: $includeEmail)
    posts @skip(if: false) {
      title
    }
  }
}
```

## 🛠️ Development Workflow

### 1. **Local Development**

```bash
# Chạy server
npm run dev

# GraphQL Playground sẽ có tại: http://localhost:4000/graphql
```

### 2. **Testing GraphQL**

- Sử dụng GraphQL Playground để test queries/mutations
- Hoặc sử dụng tools như Postman, Insomnia

### 3. **Debugging**

- Check logs trong `logs/` directory
- Sử dụng `logger.info()` và `logger.error()` trong code

## 📚 Best Practices

### 1. **Naming Conventions**

- Module names: `kebab-case` (vd: `user-management`)
- Types: `PascalCase` (vd: `UserResponse`)
- Fields: `camelCase` (vd: `firstName`)
- Constants: `UPPER_SNAKE_CASE` (vd: `API_ENDPOINT`)

### 2. **Error Handling**

- Luôn sử dụng union types với `ErrorResponse`
- Log errors với context đầy đủ
- Trả về error messages có ý nghĩa

### 3. **Performance**

- Sử dụng pagination cho list queries
- Implement caching khi cần thiết
- Optimize database queries

### 4. **Security**

- Validate input data
- Implement proper authentication/authorization
- Sanitize user inputs

## 🏪 Context Store

### Tổng Quan

**Context Store** là một cơ chế quan trọng trong hệ thống GraphQL để lưu trữ và quản lý context của request hiện tại. Nó cho phép các service functions tự động truy cập thông tin từ GraphQL request (như headers, user info) mà không cần phải truyền context qua nhiều layers.

### Cấu Trúc Context Store

```typescript
// src/utils/contextStore.ts
export interface Context {
  req: any;
  headers?: Record<string, string>;
  res: any;
}

// Store để lưu trữ context của request hiện tại
let currentContext: Context | null = null;

export const setContext = (context: Context): void => {
  currentContext = context;
};

export const getContext = (): Context | null => {
  return currentContext;
};

export const clearContext = (): void => {
  currentContext = null;
};

export const getAuthorizationHeader = (): string | undefined => {
  if (!currentContext?.headers) return undefined;

  return (
    currentContext.headers.authorization ||
    currentContext.headers.Authorization ||
    currentContext.headers["authorization"] ||
    currentContext.headers["Authorization"]
  );
};
```

### 🔧 Vai Trò của Context Store

#### 1. **Lưu Trữ Request Context**

- Lưu trữ thông tin request từ GraphQL middleware
- Bao gồm headers, user info, và các metadata khác
- Context được set khi request bắt đầu và clear khi request kết thúc

#### 2. **Tự Động Forward Headers**

- ApiClient tự động lấy headers từ contextStore
- Không cần manually truyền headers qua các service functions
- Đảm bảo consistency trong việc forward headers

#### 3. **Simplified Service Functions**

- Service functions không cần nhận context parameter
- Tự động access headers thông qua contextStore
- Code cleaner và dễ maintain hơn

### 🚀 Cách Hoạt Động

#### 1. **Setup Context trong Middleware**

```typescript
// src/middleware/context.middleware.ts
export const createContext = async ({
  req,
  res,
}: {
  req: any;
  res: any;
}): Promise<Context> => {
  const context: Context = {
    req,
    res,
    headers: req.headers,
  };

  // Lưu context vào store để axios interceptor có thể truy cập
  setContext(context);

  return context;
};
```

#### 2. **ApiClient Tự Động Sử Dụng Context**

```typescript
// src/utils/apiClient.ts
import { getContext, getAuthorizationHeader } from "./contextStore";

const ApiClient = (options: RequestProps) => {
  // Get current context from contextStore
  const currentContext = getContext();

  // Extract headers from context
  const contextHeaders = currentContext?.headers || {};

  // Get authorization header from context
  const authHeader = getAuthorizationHeader();

  // Prepare headers with context headers as defaults
  const defaultHeaders = {
    "Content-Type": "application/json",
    ...(authHeader && { Authorization: authHeader }),
    ...(contextHeaders["x-organization-id"] && {
      "x-organization-id": contextHeaders["x-organization-id"],
    }),
    // ... other headers
  };

  return request({
    baseURL: env.API_SERVICE_ENDPOINT,
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers, // Options headers override context headers
    },
  });
};
```

#### 3. **Service Functions Không Cần Context Parameter**

```typescript
// Before (cần truyền context)
export const getTermsPolicies = async (context: Context) => {
  const headers = {
    authorization: context.headers?.authorization,
    "x-organization-id": context.headers?.["x-organization-id"],
  };

  const res = await ApiClient({
    url: "/material/api/v1/terms-policies",
    method: "get",
    headers: headers,
  });
};

// After (tự động sử dụng contextStore)
export const getTermsPolicies = async () => {
  const res = await ApiClient({
    url: "/material/api/v1/terms-policies",
    method: "get",
  });
};
```

### 💡 Lợi Ích của Context Store

1. **Code Simplification**: Service functions không cần context parameter
2. **Automatic Header Forwarding**: Headers được tự động forward từ GraphQL request
3. **Consistency**: Tất cả API calls đều sử dụng cùng một pattern
4. **Maintainability**: Dễ dàng thay đổi cách handle headers ở một nơi
5. **Type Safety**: Context được type-safe với TypeScript interfaces

### 🔧 Best Practices

1. **Always Clear Context**: Đảm bảo clear context sau mỗi request
2. **Error Handling**: Handle trường hợp context không tồn tại
3. **Header Validation**: Validate headers trước khi sử dụng
4. **Logging**: Log context information để debug

## 🔍 Troubleshooting

### Lỗi Thường Gặp:

1. **Module không được nhận diện**

   - Kiểm tra import/export trong `index.ts`
   - Đảm bảo file paths đúng

2. **GraphQL Schema Errors**

   - Kiểm tra syntax trong `.schema.ts`
   - Đảm bảo types được define đúng

3. **API Connection Issues**

   - Kiểm tra `env.ts` configuration
   - Verify API endpoints

4. **Type Errors**
   - Đảm bảo TypeScript interfaces match GraphQL schema
   - Check union types implementation

## 📖 Tài Liệu Tham Khảo

- [GraphQL Official Docs](https://graphql.org/learn/)
- [Apollo Server Docs](https://www.apollographql.com/docs/apollo-server/)
- [GraphQL Tools](https://www.graphql-tools.com/)

---

**Lưu ý**: Khi thêm module mới, đảm bảo tuân theo pattern hiện tại để maintain consistency và dễ maintain.
