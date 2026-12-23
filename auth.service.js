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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const mongoose_2 = require("mongoose");
const bcrypt = require("bcryptjs");
const user_schema_1 = require("../core/users/schemas/user.schema");
let AuthService = class AuthService {
    constructor(users, jwt, config) {
        this.users = users;
        this.jwt = jwt;
        this.config = config;
    }
    safeUser(user) { return { id: user._id, email: user.email, displayName: user.displayName, role: user.role, profile: user.profile }; }
    async tokens(user) {
        const payload = { sub: String(user._id), email: user.email };
        const accessToken = await this.jwt.signAsync(payload, { secret: this.config.getOrThrow('JWT_ACCESS_SECRET'), expiresIn: '15m' });
        const refreshToken = await this.jwt.signAsync(payload, { secret: this.config.getOrThrow('JWT_REFRESH_SECRET'), expiresIn: '7d' });
        user.refreshTokenHash = await bcrypt.hash(refreshToken, 12);
        await user.save();
        return { accessToken, refreshToken };
    }
    async register(dto) {
        const exists = await this.users.exists({ email: dto.email.toLowerCase() });
        if (exists)
            throw new common_1.ConflictException('An account with this email already exists.');
        const passwordHash = await bcrypt.hash(dto.password, 12);
        const user = await this.users.create({ email: dto.email.toLowerCase(), displayName: dto.displayName, profile: dto.profile, passwordHash });
        const pair = await this.tokens(user);
        return { user: this.safeUser(user), ...pair };
    }
    async login(dto) {
        const user = await this.users.findOne({ email: dto.email.toLowerCase() }).select('+passwordHash +refreshTokenHash');
        if (!user || !(await bcrypt.compare(dto.password, user.passwordHash)))
            throw new common_1.UnauthorizedException('Invalid email or password.');
        const pair = await this.tokens(user);
        return { user: this.safeUser(user), ...pair };
    }
    async refresh(token) {
        if (!token)
            throw new common_1.UnauthorizedException('Refresh token is missing.');
        try {
            const payload = await this.jwt.verifyAsync(token, { secret: this.config.getOrThrow('JWT_REFRESH_SECRET') });
            const user = await this.users.findById(payload.sub).select('+refreshTokenHash');
            if (!user?.refreshTokenHash || !(await bcrypt.compare(token, user.refreshTokenHash)))
                throw new common_1.UnauthorizedException('Refresh token is invalid or already rotated.');
            const pair = await this.tokens(user);
            return pair;
        }
        catch {
            throw new common_1.UnauthorizedException('Refresh token is invalid or expired. Please sign in again.');
        }
    }
    async logout(userId) {
        await this.users.findByIdAndUpdate(userId, { $set: { refreshTokenHash: null } });
        return { message: 'Logged out successfully.' };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model, jwt_1.JwtService, config_1.ConfigService])
], AuthService);
//# sourceMappingURL=auth.service.js.map