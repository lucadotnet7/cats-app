import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { RegisterDto } from './dto/register.dto.js';

import * as bcryptjs from 'bcryptjs';
import { LoginDto } from './dto/login.dto.js';
import { CreateUserDto } from '../users/dto/create-user.dto.js';
import { User } from '../users/entities/user.entity.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto): Promise<CreateUserDto & User> {
    const emailExists = await this.usersService.findOneByEmail(
      registerDto.email,
    );

    if (emailExists)
      throw new BadRequestException('El correo electrónico ya está en uso.');

    const hashedPassword = await bcryptjs.hash(registerDto.password, 12);

    return await this.usersService.create({
      ...registerDto,
      password: hashedPassword,
    });
  }

  async login(loginDto: LoginDto) {
    const userExists = await this.usersService.findOneByEmail(loginDto.email);

    if (!userExists)
      throw new UnauthorizedException('Los datos ingresados no son válidos.');

    if (!(await bcryptjs.compare(loginDto.password, userExists.password)))
      throw new UnauthorizedException('Los datos ingresados no son válidos.');

    const payload = { email: userExists.email, role: userExists.rol };

    const token = await this.jwtService.signAsync(payload);

    return {
      email: userExists.email,
      token,
    };
  }
}
