import { PartialType } from '@nestjs/mapped-types';
import { CreateSheetClientDto } from './create-sheet-client.dto';

export class UpdateSheetClientDto extends PartialType(CreateSheetClientDto) {}
