"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommunityRoles = exports.COMMUNITY_ROLES_KEY = void 0;
const common_1 = require("@nestjs/common");
exports.COMMUNITY_ROLES_KEY = 'communityRoles';
const CommunityRoles = (...roles) => (0, common_1.SetMetadata)(exports.COMMUNITY_ROLES_KEY, roles);
exports.CommunityRoles = CommunityRoles;
//# sourceMappingURL=community-roles.decorator.js.map