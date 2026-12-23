import { Model, Types } from 'mongoose';
import { Membership } from './schemas/membership.schema';
import { JoinCommunityDto } from './dto/join-community.dto';
import { Community } from '../communities/schemas/community.schema';
export declare class MembershipsService {
    private membershipModel;
    private communityModel;
    constructor(membershipModel: Model<Membership>, communityModel: Model<Community>);
    join(userId: string, dto: JoinCommunityDto): Promise<import("mongoose").Document<unknown, {}, Membership, {}, {}> & Membership & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }>;
}
