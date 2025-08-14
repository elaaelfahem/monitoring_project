import { Module } from '@nestjs/common';
import { SessionLogService } from './session-log.service';
import { SessionLogController } from './session-log.controller';

@Module({
  controllers: [SessionLogController],
  providers: [SessionLogService],
})
export class SessionLogModule {}
