import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './Schemas/user.schema';
import { Model } from 'mongoose';

@Injectable()
export class UserService {
    constructor(@InjectModel(User.name) private userModel: Model<User>) {}

    async createUser(): Promise<User>{
        const newUser = new this.userModel({
            name: "Gulzar khan",
            Address : {
                city: "kohat",
                street: "Street 123"
            }
            })
         return newUser.save();
    }
     
    async findAll(): Promise<User[]>{
        return this.userModel.find()
    }
}
