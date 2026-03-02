import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { CurriculumService } from './curriculum.service';
import { CreateCurriculumThemeDto } from './dto/create-curriculum-theme.dto';
import { GenerateCurriculumDto } from './dto/generate-curriculum.dto';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('curriculum')
export class CurriculumController {
  constructor(private readonly curriculumService: CurriculumService) {}

  @Roles(Role.ADMIN, Role.TEACHER, Role.PARENT)
  @Get('current')
  findCurrentTheme() {
    return this.curriculumService.findCurrentTheme();
  }

  @Roles(Role.ADMIN, Role.TEACHER, Role.PARENT)
  @Get()
  findAll() {
    return this.curriculumService.findAll();
  }

  @Roles(Role.ADMIN, Role.TEACHER)
  @Post()
  createTheme(@Body() dto: CreateCurriculumThemeDto) {
    return this.curriculumService.createTheme(dto);
  }

  @Roles(Role.ADMIN, Role.TEACHER)
  @Post('generate')
  generateTheme(@Body() dto: GenerateCurriculumDto) {
    return this.curriculumService.generateTheme(dto);
  }
}
