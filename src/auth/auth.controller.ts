import { Controller, Post,Body, Get, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/registerUser.dto';
import { LoginDto } from './dto/loginUser.dto';
import { AuthGuard } from './auth.guard';
import { UsersService } from 'src/users/users.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService,
        private readonly usersService: UsersService
    ) {}
    @Post('register')
    async register(@Body() registerUserDto: RegisterDto) {

        console.log("Received Register User DTO in Controller:", registerUserDto);
        const token = await this.authService.registerUser(registerUserDto);
        return token ;
    }


    @Post('login')  async login(@Body() loginUserDto: LoginDto) {
const token = await this.authService.loginUser(loginUserDto);
return {
    success: true,
    message: 'Login successful',
    access_token: token.access_token,   


};
    }

    @UseGuards(AuthGuard)
@Get('profile')
async getProfile(@Request() req) {

    const userId = req.user?.sub; 
    const user = await this.usersService.getUserById(userId);
    console.log("User Profile:", user);
    return {
    id: user?._id,
    fname: user?.fname,
    lname: user?.lname,
    email: user?.email,
    };
}
}
