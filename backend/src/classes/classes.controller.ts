import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { ClassesService } from './classes.service';
import { CreateClassActivityDto } from './dto/create-class-activity.dto';
import { CreateClassDto } from './dto/create-class.dto';
import { UpdateClassDto } from './dto/update-class.dto';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('classes')
export class ClassesController {
  constructor(private readonly classesService: ClassesService) {}

  @Roles(Role.ADMIN, Role.TEACHER)
  @Get()
  findAll() {
    return this.classesService.findAll();
  }

  @Roles(Role.ADMIN, Role.TEACHER)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.classesService.findOne(id);
  }

  @Roles(Role.ADMIN)
  @Post()
  create(@Body() createClassDto: CreateClassDto) {
    return this.classesService.create(createClassDto);
  }

  @Roles(Role.ADMIN)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateClassDto: UpdateClassDto) {
    return this.classesService.update(id, updateClassDto);
  }

  @Roles(Role.ADMIN)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.classesService.remove(id);
  }

  @Roles(Role.ADMIN, Role.TEACHER)
  @Get(':id/students')
  findStudents(@Param('id') id: string) {
    return this.classesService.findStudents(id);
  }

  @Roles(Role.ADMIN, Role.TEACHER)
  @Get(':id/activities')
  findActivities(@Param('id') id: string) {
    return this.classesService.findActivities(id);
  }

  @Roles(Role.ADMIN, Role.TEACHER)
  @Post(':id/activities')
  createActivity(@Param('id') id: string, @Body() createActivityDto: CreateClassActivityDto) {
    return this.classesService.createActivity(id, createActivityDto);
  }

  @Roles(Role.ADMIN, Role.TEACHER)
  @Delete(':id/activities/:activityId')
  removeActivity(@Param('id') id: string, @Param('activityId') activityId: string) {
    return this.classesService.removeActivity(id, activityId);
  }
}
