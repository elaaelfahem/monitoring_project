import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  JoinTable,
  OneToOne,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { Project } from '../../projects/entities/project.entity';
import { Sprint } from 'src/sprint/entities/sprint.entity';
import { KPI } from 'src/kpi/entities/kpi.entity';

@Entity('teams')
export class Team {
  //ID
  @PrimaryGeneratedColumn('uuid')
  id: string;

  //NAME
  @Column()
  name: string;

  //members
  //many users per team
  @ManyToMany(() => User, (user) => user.team, { cascade: true })
  @JoinTable()
  members: User[];

  //project per team
  //one project per team 
  @OneToOne(() => Project)
  @JoinColumn()
  project: Project;

  //one team leader per team
  @ManyToOne(() => User, (user) => user.leadTeams, { nullable: false })
  teamLeader: User;

  @OneToMany(() => Sprint, (sprint) => sprint.team)
 sprints: Sprint[];

  @OneToMany(() => KPI, (kpi) => kpi.team)
  kpis: KPI[];




}
