"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MembershipsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const membership_schema_1 = require("./schemas/membership.schema");
const community_schema_1 = require("../communities/schemas/community.schema");
let MembershipsService = class MembershipsService {
    constructor(membershipModel, communityModel) {
        this.membershipModel = membershipModel;
        this.communityModel = communityModel;
    }
    async join(userId, dto) {
        const communityId = new mongoose_2.Types.ObjectId(dto.communityId);
        if (!(await this.communityModel.exists({ _id: communityId })))
            throw new common_1.NotFoundException('Community not found.');
        try {
            return await this.membershipModel.create({ user: new mongoose_2.Types.ObjectId(userId), community: communityId, role: 'member' });
        }
        catch (error) {
            if (error?.code === 11000)
                throw new common_1.ConflictException('You have already joined this community.');
            throw error;
        }
    }
};
exports.MembershipsService = MembershipsService;
exports.MembershipsService = MembershipsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(membership_schema_1.Membership.name)),
    __param(1, (0, mongoose_1.InjectModel)(community_schema_1.Community.name)),
    __metadata("design:paramtypes", [mongoose_2.Model, mongoose_2.Model])
], MembershipsService);
//# sourceMappingURL=memberships.service.js.map