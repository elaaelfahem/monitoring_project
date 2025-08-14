import { PartialType } from '@nestjs/mapped-types';
import { CreateSheetUserDto } from './create-sheet-user.dto';

export class UpdateSheetUserDto extends PartialType(CreateSheetUserDto) {}
