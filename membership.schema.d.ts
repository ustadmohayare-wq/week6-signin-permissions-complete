import { HydratedDocument, Types } from 'mongoose';
export type MembershipDocument = HydratedDocument<Membership>;
export declare class Membership {
    user: Types.ObjectId;
    community: Types.ObjectId;
    role: string;
}
export declare const MembershipSchema: import("mongoose").Schema<Membership, import("mongoose").Model<Membership, any, any, any, import("mongoose").Document<unknown, any, Membership, any, {}> & Membership & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Membership, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Membership>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<Membership> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
