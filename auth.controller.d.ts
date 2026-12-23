import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { AuthUser } from './current-user.decorator';
export declare class AuthController {
    private auth;
    constructor(auth: AuthService);
    private cookie;
    register(dto: RegisterDto, res: Response): Promise<{
        user: {
            id: any;
            email: any;
            displayName: any;
            role: any;
            profile: any;
        };
        accessToken: string;
    }>;
    login(dto: LoginDto, res: Response): Promise<{
        user: {
            id: any;
            email: any;
            displayName: any;
            role: any;
            profile: any;
        };
        accessToken: string;
    }>;
    refresh(req: Request, res: Response): Promise<{
        accessToken: string;
    }>;
    logout(user: AuthUser, res: Response): Promise<{
        message: string;
    }>;
}
