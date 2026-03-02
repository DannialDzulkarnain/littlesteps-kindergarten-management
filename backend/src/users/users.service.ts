import { Injectable } from '@nestjs/common';
import { Role } from '../common/enums/role.enum';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  findAll() {
    return [
      {
        id: 'admin1',
        email: 'admin@littlesteps.edu',
        fullName: 'Principal Miller',
        role: Role.ADMIN,
      },
    ];
  }

  findOne(id: string) {
    return {
      id,
      email: 'admin@littlesteps.edu',
      fullName: 'Principal Miller',
      role: Role.ADMIN,
    };
  }

  create(createUserDto: CreateUserDto) {
    return {
      id: 'new-user',
      ...createUserDto,
    };
  }

  update(id: string, updateUserDto: UpdateUserDto) {
    return {
      id,
      ...updateUserDto,
    };
  }
}
