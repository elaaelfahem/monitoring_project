import { Injectable } from '@nestjs/common';
import { CreateSatisfactionRateDto } from './dto/create-satisfaction-rate.dto';
import { UpdateSatisfactionRateDto } from './dto/update-satisfaction-rate.dto';

@Injectable()
export class SatisfactionRateService {
  create(createSatisfactionRateDto: CreateSatisfactionRateDto) {
    return 'This action adds a new satisfactionRate';
  }

  findAll() {
    return `This action returns all satisfactionRate`;
  }

  findOne(id: number) {
    return `This action returns a #${id} satisfactionRate`;
  }

  update(id: number, updateSatisfactionRateDto: UpdateSatisfactionRateDto) {
    return `This action updates a #${id} satisfactionRate`;
  }

  remove(id: number) {
    return `This action removes a #${id} satisfactionRate`;
  }
}
