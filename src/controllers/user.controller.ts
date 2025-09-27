import { Controller, Get, Post, Patch, Body, Param } from '@nestjs/common';
import { UserService } from '../services/user.service';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserRoleDto } from '../dto/update-user-role.dto';
import { User } from '../entities/User.entity';
import { UserWithPermissions } from '../interfaces/user-permissions.interface';
import { UserSummary } from '../interfaces/user-summary.interface';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async findAll(): Promise<UserSummary[]> {
    return this.userService.getAllUsers();
  }

  @Post()
  async create(@Body() createUserDto: CreateUserDto): Promise<User> {
    return this.userService.createUser(createUserDto);
  }

  @Get(':id/permissions')
  async getUserPermissions(@Param('id') id: string): Promise<UserWithPermissions> {
    return this.userService.getUserWithPermissions(id);
  }

  @Patch(':id/role')
  async updateRole(@Param('id') id: string, @Body() updateRoleDto: UpdateUserRoleDto): Promise<User> {
    return this.userService.updateUserRole(id, updateRoleDto.roleId);
  }
}