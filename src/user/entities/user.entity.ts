import { Project } from '../../projects/entities/project.entity';
import { Skill } from '../../skills/entities/skill.entity';
import { Team } from '../../teams/entities/team.entity';
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToMany,
  OneToMany,
  JoinTable,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  username: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column()
  phoneNumber: string;
  //to change to enum
  @Column()
  pole: string;

  @Column()
  numberOfProjects: number;
 //to change to enum
  @Column()
  type: string;

  @ManyToMany(() => Skill, (skill) => skill.users, { cascade: true })
  @JoinTable()
  skills: Skill[];

  @ManyToMany(() => Project, (project) => project.members)
  projects: Project[];

  @OneToMany(() => Project, (project) => project.projectManager)
  managedProjects: Project[];

  @ManyToMany(() => Team, (team) => team.members)
  teams: Team[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
