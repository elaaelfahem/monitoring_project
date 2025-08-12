import { IsString, IsOptional, IsEnum, IsDateString, IsUUID } from 'class-validator';
import { ProjectStatus } from '../entities/project.entity';

export class CreateProjectDto {
  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsUUID()
  projectManagerId: string;

  @IsUUID()
  clientId: string;

  @IsOptional()
  @IsDateString()
  deadline?: Date;

  @IsOptional()
  @IsEnum(ProjectStatus)
  status?: ProjectStatus;
}
