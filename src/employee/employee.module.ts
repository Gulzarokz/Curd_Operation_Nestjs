import { Module } from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { EmployeeController } from './employee.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { profile } from './Schemas/profile.schema';
import { profileSchema } from './Schemas/profile.schema';
import { EmployeeSchema, Employee } from './Schemas/employee.schema';




@Module({
  imports: [
    MongooseModule.forFeature([
      { name: profile.name, schema: profileSchema },
      { name: Employee.name, schema: EmployeeSchema }

    ])
  ],
  providers: [EmployeeService],
  controllers: [EmployeeController]
})
export class EmployeeModule { }
