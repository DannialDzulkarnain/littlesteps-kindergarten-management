import { Module } from '@nestjs/common';
import { CurriculumController } from './curriculum.controller';
import { CurriculumService } from './curriculum.service';
import { GeminiProvider } from './providers/gemini.provider';

@Module({
  controllers: [CurriculumController],
  providers: [CurriculumService, GeminiProvider],
  exports: [CurriculumService],
})
export class CurriculumModule {}
