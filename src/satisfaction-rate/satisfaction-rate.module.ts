import { Module } from '@nestjs/common';
import { SatisfactionRateService } from './satisfaction-rate.service';
import { SatisfactionRateController } from './satisfaction-rate.controller';

@Module({
  controllers: [SatisfactionRateController],
  providers: [SatisfactionRateService],
})
export class SatisfactionRateModule {}
