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
exports.CommunityRolesGuard = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const membership_schema_1 = require("../memberships/schemas/membership.schema");
const community_roles_decorator_1 = require("./community-roles.decorator");
let CommunityRolesGuard = class CommunityRolesGuard {
    constructor(reflector, memberships) {
        this.reflector = reflector;
        this.memberships = memberships;
    }
    async canActivate(context) {
        const roles = this.reflector.getAllAndOverride(community_roles_decorator_1.COMMUNITY_ROLES_KEY, [context.getHandler(), context.getClass()]);
        if (!roles?.length)
            return true;
        const req = context.switchToHttp().getRequest();
        const userId = req.user?.userId;
        const communityId = req.params.id;
        if (!userId)
            throw new common_1.ForbiddenException('Sign in is required.');
        const membership = await this.memberships.findOne({ user: userId, community: communityId }).lean();
        if (!membership)
            throw new common_1.NotFoundException('You are not a member of this community.');
        if (!roles.includes(membership.role))
            throw new common_1.ForbiddenException('Only community admins can perform this action.');
        return true;
    }
};
exports.CommunityRolesGuard = CommunityRolesGuard;
exports.CommunityRolesGuard = CommunityRolesGuard = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, mongoose_1.InjectModel)(membership_schema_1.Membership.name)),
    __metadata("design:paramtypes", [core_1.Reflector, mongoose_2.Model])
], CommunityRolesGuard);
//# sourceMappingURL=community-roles.guard.js.map