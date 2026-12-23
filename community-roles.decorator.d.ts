export declare const COMMUNITY_ROLES_KEY = "communityRoles";
export type CommunityRole = 'member' | 'admin';
export declare const CommunityRoles: (...roles: CommunityRole[]) => import("@nestjs/common").CustomDecorator<string>;
