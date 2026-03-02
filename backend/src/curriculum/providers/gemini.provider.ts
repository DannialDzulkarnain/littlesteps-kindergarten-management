import { Injectable } from '@nestjs/common';

@Injectable()
export class GeminiProvider {
  async generateTheme(topic: string) {
    return {
      title: `${topic} Explorers`,
      goals: [
        `Introduce children to ${topic.toLowerCase()} vocabulary`,
        `Encourage collaborative learning through themed activities`,
      ],
      activities: [
        `Story time focused on ${topic.toLowerCase()}`,
        `Hands-on art project inspired by ${topic.toLowerCase()}`,
      ],
      source: 'AI_GENERATED',
    };
  }
}
