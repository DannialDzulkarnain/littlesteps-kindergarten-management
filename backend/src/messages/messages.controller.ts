import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { CreateMessageDto } from './dto/create-message.dto';
import { CreateThreadDto } from './dto/create-thread.dto';
import { MessagesService } from './messages.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('message-threads')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Roles(Role.ADMIN, Role.TEACHER, Role.PARENT)
  @Get()
  findThreads() {
    return this.messagesService.findThreads();
  }

  @Roles(Role.ADMIN, Role.TEACHER, Role.PARENT)
  @Get(':id/messages')
  findMessages(@Param('id') id: string) {
    return this.messagesService.findMessages(id);
  }

  @Roles(Role.ADMIN, Role.TEACHER, Role.PARENT)
  @Post()
  createThread(@Body() dto: CreateThreadDto) {
    return this.messagesService.createThread(dto);
  }

  @Roles(Role.ADMIN, Role.TEACHER, Role.PARENT)
  @Post(':id/messages')
  createMessage(@Param('id') id: string, @Body() dto: CreateMessageDto) {
    return this.messagesService.createMessage(id, dto);
  }
}
