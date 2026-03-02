import { Injectable } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@Injectable()
export class StudentsService {
  findAll() {
    return [
      {
        id: 's1',
        fullName: 'Liam Johnson',
        classId: 'c1',
        primaryParentId: 'p1',
        allergies: ['Peanuts'],
      },
    ];
  }

  findOne(id: string) {
    return {
      id,
      fullName: 'Liam Johnson',
      classId: 'c1',
      primaryParentId: 'p1',
      allergies: ['Peanuts'],
    };
  }

  create(createStudentDto: CreateStudentDto) {
    return {
      id: 'new-student',
      ...createStudentDto,
    };
  }

  update(id: string, updateStudentDto: UpdateStudentDto) {
    return {
      id,
      ...updateStudentDto,
    };
  }
}
