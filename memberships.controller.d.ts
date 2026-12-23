import { MembershipsService } from './memberships.service';
import { JoinCommunityDto } from './dto/join-community.dto';
import { AuthUser } from '../../auth/current-user.decorator';
export declare class MembershipsController {
    private memberships;
    constructor(memberships: MembershipsService);
    join(user: AuthUser, dto: JoinCommunityDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/membership.schema").Membership, {}, {}> & import("./schemas/membership.schema").Membership & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
}
