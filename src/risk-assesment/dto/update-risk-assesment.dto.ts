import { PartialType } from '@nestjs/mapped-types';
import { CreateRiskAssesmentDto } from './create-risk-assesment.dto';

export class UpdateRiskAssesmentDto extends PartialType(CreateRiskAssesmentDto) {}
