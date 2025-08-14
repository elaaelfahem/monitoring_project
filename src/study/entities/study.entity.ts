import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { Project } from '../../projects/entities/project.entity';
import { User } from '../../user/entities/user.entity';

export enum StudyType {
  FEASIBILITY = 'feasibility',
  AI_DECISION = 'ai_decision',
  TECHNICAL = 'technical',
}

@Entity('studies')
export class Study {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Project, (project) => project.studies, { nullable: false, onDelete: 'CASCADE' })
  project: Project;

  @ManyToOne(() => User, (user) => user.preparedStudies, { nullable: false, onDelete: 'CASCADE' })
  preparedBy: User;

  @Column({
    type: 'enum',
    enum: StudyType,
  })
  type: StudyType;

  @Column('int')
  complexity: number;

  @Column('int')
  durationEstimate: number;

  @Column('float')
  aiScoring: number;

  @CreateDateColumn()
  createdAt: Date;
}
