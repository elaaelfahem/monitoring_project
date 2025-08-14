import { PartialType } from '@nestjs/mapped-types';
import { CreateSatisfactionRateDto } from './create-satisfaction-rate.dto';

export class UpdateSatisfactionRateDto extends PartialType(CreateSatisfactionRateDto) {}
