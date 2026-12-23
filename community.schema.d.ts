import { HydratedDocument } from 'mongoose';
export type CommunityDocument = HydratedDocument<Community>;
export declare class Community {
    name: string;
    slug: string;
    description?: string;
    type: string;
}
export declare const CommunitySchema: import("mongoose").Schema<Community, import("mongoose").Model<Community, any, any, any, import("mongoose").Document<unknown, any, Community, any, {}> & Community & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Community, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Community>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<Community> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
