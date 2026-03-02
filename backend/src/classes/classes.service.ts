import { Injectable } from '@nestjs/common';
import { CreateClassActivityDto } from './dto/create-class-activity.dto';
import { CreateClassDto } from './dto/create-class.dto';
import { UpdateClassDto } from './dto/update-class.dto';

@Injectable()
export class ClassesService {
  findAll() {
    return [
      {
        id: 'c1',
        name: 'The Butterflies',
        teacherId: 'u1',
        capacity: 15,
      },
    ];
  }

  findOne(id: string) {
    return {
      id,
      name: 'The Butterflies',
      teacherId: 'u1',
      capacity: 15,
    };
  }

  create(createClassDto: CreateClassDto) {
    return {
      id: 'new-class',
      ...createClassDto,
    };
  }

  update(id: string, updateClassDto: UpdateClassDto) {
    return {
      id,
      ...updateClassDto,
    };
  }

  remove(id: string) {
    return {
      id,
      deleted: true,
    };
  }

  findStudents(id: string) {
    return {
      classId: id,
      students: [
        {
          id: 's1',
          fullName: 'Liam Johnson',
        },
      ],
    };
  }

  findActivities(id: string) {
    return {
      classId: id,
      activities: [],
    };
  }

  createActivity(id: string, createActivityDto: CreateClassActivityDto) {
    return {
      id: 'new-activity',
      classId: id,
      ...createActivityDto,
    };
  }

  removeActivity(classId: string, activityId: string) {
    return {
      classId,
      activityId,
      deleted: true,
    };
  }
}
