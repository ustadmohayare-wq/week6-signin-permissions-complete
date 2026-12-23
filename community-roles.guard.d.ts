import { CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Model } from 'mongoose';
import { Membership } from '../memberships/schemas/membership.schema';
export declare class CommunityRolesGuard implements CanActivate {
    private reflector;
    private memberships;
    constructor(reflector: Reflector, memberships: Model<Membership>);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
