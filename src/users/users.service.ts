import { Injectable } from '@nestjs/common';


@Injectable()
export class UsersService {
createUser(registerUserDto: RegisterDto) {
    return { message: 'User created successfully' };    

}
}
