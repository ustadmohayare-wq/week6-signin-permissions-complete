import { Model, Types } from 'mongoose';
import { Community } from './schemas/community.schema';
import { CreateCommunityDto } from './dto/create-community.dto';
import { UpdateCommunityDto } from './dto/update-community.dto';
import { Membership } from '../memberships/schemas/membership.schema';
export declare class CommunitiesService {
    private communityModel;
    private membershipModel;
    constructor(communityModel: Model<Community>, membershipModel: Model<Membership>);
    private makeSlug;
    create(userId: string, dto: CreateCommunityDto): Promise<import("mongoose").Document<unknown, {}, Community, {}, {}> & Community & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }>;
    findAll(page?: number, limit?: number): import("mongoose").Query<(import("mongoose").FlattenMaps<{
        name: string;
        slug: string;
        description?: string | undefined;
        type: string;
    }> & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, Community, {}, {}> & Community & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, {}, Community, "find", {}>;
    findOne(id: string): Promise<import("mongoose").FlattenMaps<{
        name: string;
        slug: string;
        description?: string | undefined;
        type: string;
    }> & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }>;
    update(id: string, dto: UpdateCommunityDto): Promise<import("mongoose").FlattenMaps<{
        name: string;
        slug: string;
        description?: string | undefined;
        type: string;
    }> & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
    getMembers(id: string): Promise<(import("mongoose").FlattenMaps<{
        user: Types.ObjectId;
        community: Types.ObjectId;
        role: string;
    }> & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    })[]>;
}
