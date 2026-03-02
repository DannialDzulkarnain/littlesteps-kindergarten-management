import { Injectable } from '@nestjs/common';
import { CreateMessageDto } from './dto/create-message.dto';
import { CreateThreadDto } from './dto/create-thread.dto';

@Injectable()
export class MessagesService {
  findThreads() {
    return [
      {
        id: 'thread1',
        studentId: 's1',
        teacherId: 'u1',
        parentId: 'p1',
      },
    ];
  }

  findMessages(threadId: string) {
    return {
      threadId,
      messages: [
        {
          id: 'm1',
          body: 'Reminder: nature walk tomorrow.',
        },
      ],
    };
  }

  createThread(dto: CreateThreadDto) {
    return {
      id: 'new-thread',
      ...dto,
    };
  }

  createMessage(threadId: string, dto: CreateMessageDto) {
    return {
      id: 'new-message',
      threadId,
      ...dto,
    };
  }
}
