import { Injectable } from '@nestjs/common';
import { CreateRiskAssesmentDto } from './dto/create-risk-assesment.dto';
import { UpdateRiskAssesmentDto } from './dto/update-risk-assesment.dto';

@Injectable()
export class RiskAssesmentService {
  create(createRiskAssesmentDto: CreateRiskAssesmentDto) {
    return 'This action adds a new riskAssesment';
  }

  findAll() {
    return `This action returns all riskAssesment`;
  }

  findOne(id: number) {
    return `This action returns a #${id} riskAssesment`;
  }

  update(id: number, updateRiskAssesmentDto: UpdateRiskAssesmentDto) {
    return `This action updates a #${id} riskAssesment`;
  }

  remove(id: number) {
    return `This action removes a #${id} riskAssesment`;
  }
}
