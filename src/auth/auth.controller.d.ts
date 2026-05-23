import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import type { Request, Response } from 'express';
import { GoogleUser } from './types/google.type';
interface AuthenticatedRequest extends Request {
    user: any;
}
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<{
        accessToken: string;
        user: import("./auth.service").AuthUser;
    }>;
    login(dto: LoginDto): Promise<{
        accessToken: string;
        user: import("./auth.service").AuthUser;
    }>;
    googleLogin(): void;
    googleRedirect(req: Request & {
        user: GoogleUser;
    }): {
        accessToken: string;
        user: import("./auth.service").AuthUser;
    };
    googleCallback(req: AuthenticatedRequest, res: Response): void | Response<any, Record<string, any>>;
}
export {};
