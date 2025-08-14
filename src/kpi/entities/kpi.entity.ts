import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from 'typeorm';
import { Sprint } from '../../sprint/entities/sprint.entity';
import { Team } from '../../teams/entities/team.entity';
import { Project } from '../../projects/entities/project.entity';

@Entity('kpis')
export class KPI {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('float')
  target: number;

  @Column('float')
  value: number;

  @Column()
  type: string;

  @ManyToOne(() => Sprint, (sprint) => sprint.kpis, { nullable: false, onDelete: 'CASCADE' })
  sprint: Sprint;

  @ManyToOne(() => Team, (team) => team.kpis, { nullable: false, onDelete: 'CASCADE' })
  team: Team;

  @ManyToOne(() => Project, (project) => project.kpis, { nullable: false, onDelete: 'CASCADE' })
  project: Project;
}
