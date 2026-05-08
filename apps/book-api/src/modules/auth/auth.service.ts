import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException
} from "@nestjs/common";
import { hashPassword } from "../../common/utils/hash-password.js";
import { RegisterDto } from "./dto/register.dto.js";
import { LoginDto } from "./dto/login.dto.js";
import { UsersService } from "../users/users.service.js";

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}

  /**
   * Creates a user record and returns a simple auth foundation payload.
   * JWT and refresh token flows are intentionally deferred from this phase.
   */
  async register(registerDto: RegisterDto) {
    const existingUser = await this.usersService.findByEmail(registerDto.email);

    if (existingUser) {
      throw new ConflictException("Email is already registered");
    }

    const user = await this.usersService.createUser(
      registerDto.email,
      registerDto.password,
      registerDto.name
    );

    return {
      user,
      token: `mock-token-${user.id}`
    };
  }

  async login(loginDto: LoginDto) {
    const user = await this.usersService.findByEmail(loginDto.email);

    if (!user || user.passwordHash !== hashPassword(loginDto.password)) {
      throw new UnauthorizedException("Invalid credentials");
    }

    return {
      user,
      token: `mock-token-${user.id}`
    };
  }

  async me(userId?: string) {
    if (!userId) {
      throw new UnauthorizedException("x-user-id header is required");
    }

    const user = await this.usersService.findById(userId);

    if (!user) {
      throw new NotFoundException("User not found");
    }

    return user;
  }
}
