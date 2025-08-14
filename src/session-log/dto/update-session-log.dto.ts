import { PartialType } from '@nestjs/mapped-types';
import { CreateSessionLogDto } from './create-session-log.dto';

export class UpdateSessionLogDto extends PartialType(CreateSessionLogDto) {}
