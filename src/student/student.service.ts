import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { StudentDocument, students } from './schema.student';
import { Model } from 'mongoose';
import { promises } from 'dns';

@Injectable()
export class StudentService {
    constructor(
        @InjectModel(students.name) private studentModel: Model<StudentDocument>
    ) { };


    async createStudent(data: Partial<students>):
        Promise<students> {
        const newStudent = new this.studentModel(data);
        return newStudent.save();
    }


    async getAllStudents(): Promise<students[]> {
        return this.studentModel.find().exec();
    }

    async getStudenById(id: string): Promise<students | null> {
        return this.studentModel.findById(id).exec();
    }

    async updateStudent(id: string, data: Partial<students>): Promise<students | null> {
        return this.studentModel.findByIdAndUpdate(id, data, { new: true }).exec();
    }

    async patchStudent(id: string, data: Partial<students>):
        Promise<students | null> {
        // return this.studentModel.findByIdAndUpdate(id, data, { new: true }).exec();
        const updatedStudent = await this.studentModel.findByIdAndUpdate(id, {
            name: data.name ?? null,
            age: data.age ?? null,
            email: data.email ?? null
        }, { overwrite: true, new: true })
        return updatedStudent;
    }

    async deleteStudent(id: string): Promise<students | null> {
        return this.studentModel.findByIdAndDelete(id).exec();
    }
}
