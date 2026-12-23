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
exports.CommunitiesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const community_schema_1 = require("./schemas/community.schema");
const membership_schema_1 = require("../memberships/schemas/membership.schema");
let CommunitiesService = class CommunitiesService {
    constructor(communityModel, membershipModel) {
        this.communityModel = communityModel;
        this.membershipModel = membershipModel;
    }
    makeSlug(name) { return name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''); }
    async create(userId, dto) {
        try {
            const community = await this.communityModel.create({ ...dto, slug: this.makeSlug(dto.name) });
            await this.membershipModel.create({ user: new mongoose_2.Types.ObjectId(userId), community: community._id, role: 'admin' });
            return community;
        }
        catch (error) {
            if (error?.code === 11000)
                throw new common_1.ConflictException('A community with this name/slug already exists.');
            throw error;
        }
    }
    findAll(page = 1, limit = 10) {
        const safePage = Math.max(1, page), safeLimit = Math.min(100, Math.max(1, limit));
        return this.communityModel.find().sort({ createdAt: -1 }).skip((safePage - 1) * safeLimit).limit(safeLimit).lean();
    }
    async findOne(id) { const community = await this.communityModel.findById(id).lean(); if (!community)
        throw new common_1.NotFoundException('Community not found.'); return community; }
    async update(id, dto) {
        const changes = { ...dto };
        if (dto.name)
            changes.slug = this.makeSlug(dto.name);
        try {
            const community = await this.communityModel.findByIdAndUpdate(id, changes, { new: true, runValidators: true }).lean();
            if (!community)
                throw new common_1.NotFoundException('Community not found.');
            return community;
        }
        catch (error) {
            if (error?.code === 11000)
                throw new common_1.ConflictException('A community with this name/slug already exists.');
            throw error;
        }
    }
    async remove(id) { const community = await this.communityModel.findByIdAndDelete(id).lean(); if (!community)
        throw new common_1.NotFoundException('Community not found.'); await this.membershipModel.deleteMany({ community: id }); return { message: 'Community deleted successfully.' }; }
    async getMembers(id) { await this.findOne(id); return this.membershipModel.find({ community: id }).populate('user', 'displayName email').sort({ createdAt: -1 }).lean(); }
};
exports.CommunitiesService = CommunitiesService;
exports.CommunitiesService = CommunitiesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(community_schema_1.Community.name)),
    __param(1, (0, mongoose_1.InjectModel)(membership_schema_1.Membership.name)),
    __metadata("design:paramtypes", [mongoose_2.Model, mongoose_2.Model])
], CommunitiesService);
//# sourceMappingURL=communities.service.js.map