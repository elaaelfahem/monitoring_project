import { Injectable } from '@nestjs/common';
import { CreateSessionLogDto } from './dto/create-session-log.dto';
import { UpdateSessionLogDto } from './dto/update-session-log.dto';

@Injectable()
export class SessionLogService {
  create(createSessionLogDto: CreateSessionLogDto) {
    return 'This action adds a new sessionLog';
  }

  findAll() {
    return `This action returns all sessionLog`;
  }

  findOne(id: number) {
    return `This action returns a #${id} sessionLog`;
  }

  update(id: number, updateSessionLogDto: UpdateSessionLogDto) {
    return `This action updates a #${id} sessionLog`;
  }

  remove(id: number) {
    return `This action removes a #${id} sessionLog`;
  }
}
