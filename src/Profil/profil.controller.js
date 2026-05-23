import { createParamDecorator } from '@nestjs/common';
export const GetUser = createParamDecorator((data, ctx) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;
    return data ? user[data] : user;
});
export default GetUser;
//# sourceMappingURL=profil.controller.js.map