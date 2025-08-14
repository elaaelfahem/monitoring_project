import { Module } from '@nestjs/common';
import { ActivityCalendarService } from './activity-calendar.service';
import { ActivityCalendarController } from './activity-calendar.controller';

@Module({
  controllers: [ActivityCalendarController],
  providers: [ActivityCalendarService],
})
export class ActivityCalendarModule {}
