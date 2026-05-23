/* eslint-disable prettier/prettier */
import { createParamDecorator} from "@nestjs/common";
import { Request } from "express";
import { JwtPayload } from "../types/jwt-payload.interface";

interface AuthRequest extends Request {
  user: JwtPayload;
}

export const GetUser = createParamDecorator<
  keyof JwtPayload | undefined, // Data
  JwtPayload | JwtPayload[keyof JwtPayload] // ReturnType
>((data, ctx) => {
  const request = ctx.switchToHttp().getRequest<AuthRequest>();
  const user = request.user;

  return data ? user[data] : user;
});

