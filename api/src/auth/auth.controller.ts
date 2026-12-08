import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { LoginResponse } from './types/responses/login.response.js';
import type { RequestWithUser } from './types/common/request.js';
import { ERole } from '../shared/enums/roles.enum.js';
import { Auth } from '../shared/decorators/auth.decorator.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto): Promise<LoginResponse> {
    return await this.authService.login(loginDto);
  }

  @Get('profile')
  @Auth(ERole.ADMIN)
  async profile(@Req() req: RequestWithUser) {
    const user = await this.authService.getUserProfile(req.user!);

    if (!user) return '';

    return { email: user.email, name: user.name, role: user.role };
  }
}
