import { Injectable } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { RegisterDto } from './dto/registerUser.dto';
import bcript from "bcrypt"
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/loginUser.dto';

@Injectable()
export class AuthService {

    constructor(   
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService,
    ) {}

    async registerUser(registerUserDto: RegisterDto) {



        const saltRounds = 10;

        const hash=await bcript.hash(registerUserDto.password, saltRounds);
        console.log("Register User DTO:", registerUserDto);
  
        const user = await this.usersService.createUser({ ...registerUserDto, password: hash });
        console.log("Created User:", user);

        const payload ={sub:user._id, role: user.role};
        const token= await this.jwtService.signAsync(payload);
        console.log("Generated JWT Token:", token);

        return {access_token: token};
    }

    async loginUser(loginUserDto: LoginDto) {

        const user = await this.usersService.findByEmail(loginUserDto.email);
        if (!user) {
            throw new Error('Invalid credentials');
        }

        const isPasswordValid = await bcript.compare(loginUserDto.password, user.password);
        if (!isPasswordValid) {
            throw new Error('Invalid credentials');
        }

        const payload ={sub:user._id, role: user.role};
        const token= await this.jwtService.signAsync(payload);
        return {access_token: token};
    }


    
}
