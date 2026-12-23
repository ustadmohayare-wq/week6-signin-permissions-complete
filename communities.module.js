"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommunitiesModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const community_schema_1 = require("./schemas/community.schema");
const membership_schema_1 = require("../memberships/schemas/membership.schema");
const communities_controller_1 = require("./communities.controller");
const communities_service_1 = require("./communities.service");
const community_roles_guard_1 = require("./community-roles.guard");
let CommunitiesModule = class CommunitiesModule {
};
exports.CommunitiesModule = CommunitiesModule;
exports.CommunitiesModule = CommunitiesModule = __decorate([
    (0, common_1.Module)({
        imports: [mongoose_1.MongooseModule.forFeature([{ name: community_schema_1.Community.name, schema: community_schema_1.CommunitySchema }, { name: membership_schema_1.Membership.name, schema: membership_schema_1.MembershipSchema }])],
        controllers: [communities_controller_1.CommunitiesController], providers: [communities_service_1.CommunitiesService, community_roles_guard_1.CommunityRolesGuard],
    })
], CommunitiesModule);
//# sourceMappingURL=communities.module.js.map