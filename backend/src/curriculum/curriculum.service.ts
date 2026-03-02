import { Injectable } from '@nestjs/common';
import { CreateCurriculumThemeDto } from './dto/create-curriculum-theme.dto';
import { GenerateCurriculumDto } from './dto/generate-curriculum.dto';
import { GeminiProvider } from './providers/gemini.provider';

@Injectable()
export class CurriculumService {
  constructor(private readonly geminiProvider: GeminiProvider) {}

  findCurrentTheme() {
    return {
      id: 'ct1',
      title: 'Autumn Wonders',
      weekNumber: '2026-W10',
      goals: ['Identify changing colors', 'Explore seasonal changes'],
      activities: ['Leaf painting', 'Nature walk'],
      source: 'STAFF_CREATED',
    };
  }

  findAll() {
    return [this.findCurrentTheme()];
  }

  createTheme(dto: CreateCurriculumThemeDto) {
    return {
      id: 'new-theme',
      ...dto,
    };
  }

  generateTheme(dto: GenerateCurriculumDto) {
    return this.geminiProvider.generateTheme(dto.topic);
  }
}
