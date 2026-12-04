import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { RegisterDto } from './dto/register.dto.js';

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}

  async register(registerDto: RegisterDto) {
    const emailExists = await this.usersService.findOneByEmail(
      registerDto.email,
    );

    if (emailExists) return 'El correo electrónico ya existe.';
    else return 'Registrado!';
  }

  async login() {
    return 'login';
  }
}
