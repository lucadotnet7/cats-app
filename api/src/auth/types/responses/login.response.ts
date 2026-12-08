import { ERole } from '../../../shared/enums/roles.enum.js';

export type LoginResponse = {
  email: string;
  role: ERole;
  accessToken: string;
};
