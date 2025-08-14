import { Module } from '@nestjs/common';
import { RiskAssesmentService } from './risk-assesment.service';
import { RiskAssesmentController } from './risk-assesment.controller';

@Module({
  controllers: [RiskAssesmentController],
  providers: [RiskAssesmentService],
})
export class RiskAssesmentModule {}
