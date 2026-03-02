import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Role } from '../common/enums/role.enum';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async login(loginDto: LoginDto) {
    const user = {
      id: 'demo-admin',
      email: loginDto.email,
      role: Role.ADMIN,
      fullName: 'Demo Administrator',
    };

    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    return {
      accessToken: await this.jwtService.signAsync(payload),
      refreshToken: await this.jwtService.signAsync(payload, {
        secret: this.configService.getOrThrow<string>('JWT_REFRESH_SECRET'),
        expiresIn: '7d',
      }),
      user,
    };
  }

  async refreshTokens(_: RefreshTokenDto) {
    const payload = {
      sub: 'demo-admin',
      email: 'admin@littlesteps.edu',
      role: Role.ADMIN,
    };

    return {
      accessToken: await this.jwtService.signAsync(payload),
    };
  }

  getCurrentUser(user: { userId: string; email: string; role: Role }) {
    return user;
  }
}
