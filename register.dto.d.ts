declare class RegisterProfileDto {
    bio?: string;
    location?: string;
}
export declare class RegisterDto {
    email: string;
    password: string;
    displayName: string;
    profile?: RegisterProfileDto;
}
export {};
