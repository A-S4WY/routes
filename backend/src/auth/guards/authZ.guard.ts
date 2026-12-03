import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { IS_PUBLIC } from "@/decorators/public.decorator";
import { ALLOWED_ROLES, Role } from "@/decorators/roles.decorator";

@Injectable()
export class AuthZGuard implements CanActivate {
    
    constructor(private reflector: Reflector) {}

    canActivate(context: ExecutionContext) : boolean {
        const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC, [
            context.getHandler(),
            context.getClass()
        ]);
        
        if (isPublic) {
            return true;
        }

        const allowedRoles = this.reflector.getAllAndOverride<Role[]>(ALLOWED_ROLES, [
            context.getHandler(),
            context.getClass()
        ]);

        if (!allowedRoles || allowedRoles.length == 0)
        {
            return false;
        }

        if (allowedRoles.includes(Role.ANY)) {
            return true;
        }

        const user = context.switchToHttp().getRequest().user;
        return allowedRoles.includes(user.role);
    }
}
