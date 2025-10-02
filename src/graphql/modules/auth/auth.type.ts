import { ErrorResponse } from "../../common/base.type";

export interface UserDetailResponse {
  userId?: string;
  username?: string;
  email?: string;
  phoneNumber?: string;
  givenName?: string;
  familyName?: string;
}

export type UserDetailResponseUnion = UserDetailResponse | ErrorResponse;
