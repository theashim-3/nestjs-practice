import { Injectable } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { RegisterDto } from './dto/registerUser.dto';
import bcript from "bcrypt"

@Injectable()
export class AuthService {

    constructor(private readonly usersService: UsersService) {}

    async registerUser(registerUserDto: RegisterDto) {



        const saltRounds = 10;

        const hash=await bcript.hash(registerUserDto.password, saltRounds);
        console.log("Register User DTO:", registerUserDto);
  
        return this.usersService.createUser({ ...registerUserDto, password: hash });
    }
}
