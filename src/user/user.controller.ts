import { Controller, Get, Post } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Post()
    async create() {
        return this.userService.createUser();
    }

    @Get()
    async find() {
        return this.userService.findAll();
    }
}
