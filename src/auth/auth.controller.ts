import { Controller, Post,Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/registerUser.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}
    @Post('register')
 register(@Body() registerUserDto: RegisterDto) {

        console.log("Received Register User DTO in Controller:", registerUserDto);
        const result = this.authService.registerUser(registerUserDto);
        return result;
    }
}
