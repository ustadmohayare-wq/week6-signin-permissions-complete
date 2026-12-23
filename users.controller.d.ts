import { UsersService } from './users.service';
export declare class UsersController {
    private users;
    constructor(users: UsersService);
    findAll(): import("mongoose").Query<(import("mongoose").FlattenMaps<{
        email: string;
        displayName: string;
        passwordHash: string;
        refreshTokenHash?: string | null | undefined;
        role: string;
        profile: {
            bio?: string | undefined;
            location?: string | undefined;
            skills: {
                name: string;
                verified: boolean;
            }[];
        };
    }> & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, import("./schemas/user.schema").User, {}, {}> & import("./schemas/user.schema").User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, {}, import("./schemas/user.schema").User, "find", {}>;
    findOne(id: string): Promise<import("mongoose").FlattenMaps<{
        email: string;
        displayName: string;
        passwordHash: string;
        refreshTokenHash?: string | null | undefined;
        role: string;
        profile: {
            bio?: string | undefined;
            location?: string | undefined;
            skills: {
                name: string;
                verified: boolean;
            }[];
        };
    }> & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
}
