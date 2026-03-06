import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Employee } from './Schemas/employee.schema';
import { profile } from './Schemas/profile.schema';

@Injectable()
export class EmployeeService {

    constructor(
        @InjectModel(Employee.name) private employeeModel: Model<Employee>,
        @InjectModel(profile.name) private profileModel: Model<profile>,
    ) { }

    async createEmployee(): Promise<Employee> {

        const profile = await new this.profileModel({
            age: 30,
            qulification: "BSSS"
        }).save();

        const employee = new this.employeeModel({
            name: "Gulzar Khan",
            profile: profile._id
        });

        return employee.save();
    }

    async getEmployee(): Promise<Employee[]> {
        return this.employeeModel.find().populate('profile');
    }

}