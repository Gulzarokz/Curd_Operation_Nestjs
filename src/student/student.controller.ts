import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
import { StudentService } from './student.service';
import { students } from './schema.student';

@Controller('student')
export class StudentController {
    constructor(private readonly studentService: StudentService) { };

    @Post()
    async createStudent(@Body() data: Partial<students>) {
        return this.studentService.createStudent(data);
    }

    @Get()
    async getAllStudents() {
        return this.studentService.getAllStudents();
    }
    @Get(':id')
    async getStudentById(@Param('id') id: string) {
        return this.studentService.getStudenById(id);
    }

    @Put(':id')
    async updateStudents(
        @Param('id') id: string,
        @Body() data: Partial<students>
    ) {
        return this.studentService.updateStudent(id, data);
    }

    @Patch(':id')
    async patchStudent(
        @Param('id') id: string,
        @Body() data: Partial<students>
    ) {
        return this.studentService.patchStudent(id, data);
    }

    @Delete(':id')
    async deleteStudent(
        @Param('id') id: string
    ) {
        return this.studentService.deleteStudent(id);
    }
}
