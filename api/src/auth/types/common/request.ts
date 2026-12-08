import type { Request } from 'express';

export interface UserRequest {
  email: string;
  role: string;
}

export type RequestWithUser = Request & {
  user?: UserRequest;
};
