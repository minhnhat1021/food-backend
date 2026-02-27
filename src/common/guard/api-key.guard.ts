import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Reflector } from "@nestjs/core";

@Injectable()
export class ApiKeyGuard implements CanActivate {
    constructor(private readonly reflector: Reflector, private readonly configService: ConfigService) { }

    canActivate(context: ExecutionContext): boolean {
        const apiKey = this.configService.get<string>("thanhToan.apiKey");
        const headerAuth = context.switchToHttp().getRequest().body.headers;
        if (headerAuth === apiKey) {
            return true;
        } else {
            return false;
        }
    }
}
