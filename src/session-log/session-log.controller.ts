import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SessionLogService } from './session-log.service';
import { CreateSessionLogDto } from './dto/create-session-log.dto';
import { UpdateSessionLogDto } from './dto/update-session-log.dto';

@Controller('session-log')
export class SessionLogController {
  constructor(private readonly sessionLogService: SessionLogService) {}

  @Post()
  create(@Body() createSessionLogDto: CreateSessionLogDto) {
    return this.sessionLogService.create(createSessionLogDto);
  }

  @Get()
  findAll() {
    return this.sessionLogService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.sessionLogService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSessionLogDto: UpdateSessionLogDto) {
    return this.sessionLogService.update(+id, updateSessionLogDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sessionLogService.remove(+id);
  }
}
