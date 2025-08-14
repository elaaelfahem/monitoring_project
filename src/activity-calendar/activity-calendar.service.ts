import { Injectable } from '@nestjs/common';
import { CreateActivityCalendarDto } from './dto/create-activity-calendar.dto';
import { UpdateActivityCalendarDto } from './dto/update-activity-calendar.dto';

@Injectable()
export class ActivityCalendarService {
  create(createActivityCalendarDto: CreateActivityCalendarDto) {
    return 'This action adds a new activityCalendar';
  }

  findAll() {
    return `This action returns all activityCalendar`;
  }

  findOne(id: number) {
    return `This action returns a #${id} activityCalendar`;
  }

  update(id: number, updateActivityCalendarDto: UpdateActivityCalendarDto) {
    return `This action updates a #${id} activityCalendar`;
  }

  remove(id: number) {
    return `This action removes a #${id} activityCalendar`;
  }
}
