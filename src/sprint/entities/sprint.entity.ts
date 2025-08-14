import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
} from 'typeorm';
import { Project } from '../../projects/entities/project.entity';
import { Task } from '../../tasks/entities/task.entity';
import { User } from '../../user/entities/user.entity';
import { Team } from '../../teams/entities/team.entity';
import { KPI } from '../../kpi/entities/kpi.entity'

@Entity('sprints')
export class Sprint {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  type: string;

  @Column({ type: 'date' })
  startDate: Date;

  @Column({ type: 'date' })
  endDate: Date;

  @ManyToOne(() => Team, (team) => team.sprints, { nullable: false, onDelete: 'CASCADE' })
  team: Team;

  @ManyToOne(() => Project, (project) => project.sprints, { nullable: false, onDelete: 'CASCADE' })
  project: Project;

  @OneToMany(() => Task, (task) => task.sprint, { cascade: true })
  tasks: Task[];

  @ManyToOne(() => User, (user) => user.sprints, { nullable: false, onDelete: 'CASCADE' })
  createdBy: User; 
  @OneToMany(() => KPI, (kpi) => kpi.sprint, { cascade: true })
    kpis: KPI[];

}
