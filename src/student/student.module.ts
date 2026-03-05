import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { students, studentSchema } from './schema.student';
import { StudentService } from './student.service';
import { StudentController } from './student.controller';

@Module({
    imports: [
        MongooseModule.forFeature([{ name: students.name, schema: studentSchema }])
    ],
    providers: [StudentService],
    controllers: [StudentController]
})
export class StudentModule {

}
