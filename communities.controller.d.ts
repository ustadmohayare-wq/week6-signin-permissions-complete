import { CommunitiesService } from './communities.service';
import { CreateCommunityDto } from './dto/create-community.dto';
import { UpdateCommunityDto } from './dto/update-community.dto';
import { AuthUser } from '../../auth/current-user.decorator';
export declare class CommunitiesController {
    private communities;
    constructor(communities: CommunitiesService);
    create(user: AuthUser, dto: CreateCommunityDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/community.schema").Community, {}, {}> & import("./schemas/community.schema").Community & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    findAll(page?: number, limit?: number): import("mongoose").Query<(import("mongoose").FlattenMaps<{
        name: string;
        slug: string;
        description?: string | undefined;
        type: string;
    }> & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, import("./schemas/community.schema").Community, {}, {}> & import("./schemas/community.schema").Community & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, {}, import("./schemas/community.schema").Community, "find", {}>;
    getMembers(id: string): Promise<(import("mongoose").FlattenMaps<{
        user: import("mongoose").Types.ObjectId;
        community: import("mongoose").Types.ObjectId;
        role: string;
    }> & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    findOne(id: string): Promise<import("mongoose").FlattenMaps<{
        name: string;
        slug: string;
        description?: string | undefined;
        type: string;
    }> & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    update(id: string, dto: UpdateCommunityDto): Promise<import("mongoose").FlattenMaps<{
        name: string;
        slug: string;
        description?: string | undefined;
        type: string;
    }> & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
