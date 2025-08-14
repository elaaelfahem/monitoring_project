import { Project } from '../../projects/entities/project.entity';
import { Skill } from '../../skills/entities/skill.entity';
import { Team } from '../../teams/entities/team.entity';
import { SessionLog } from 'src/session-log/entities/session-log.entity';
import { Event } from 'src/events/entities/event.entity';
import { ActivityCalendar } from 'src/activity-calendar/entities/activity-calendar.entity';
import { Notification } from 'src/notifications/entities/notification.entity';
import { SupportTicket } from 'src/support-ticket/entities/support-ticket.entity';
import { Study } from 'src/study/entities/study.entity';
import { Sprint } from 'src/sprint/entities/sprint.entity';
import { SheetUser } from 'src/sheet-user/entities/sheet-user.entity';

import {
  Column,
  Entity,
  PrimaryGeneratedColumn, 
  CreateDateColumn,
  UpdateDateColumn,
  ManyToMany,
  OneToMany,
  JoinTable,
  OneToOne,
} from 'typeorm';

export enum UserType {
  MEMBER='member',
  TEAM_LEADER='team_leader'
}

export enum Pole {
  PROJECT = 'pole_project',
  DEV_COM = 'pole_development_comerciale',
  MARKETING = 'pole_marketing',
}

@Entity('users')
export class User {
  //id
  @PrimaryGeneratedColumn('uuid')
  id: string;
  //name
  @Column()
  username: string;
  //email
  @Column({ unique: true })
  email: string;
  //password
  @Column()
  password: string;
  //phone number
  @Column()
  phoneNumber: string;
  
  //pole
  @Column({
  type: 'enum',
  enum:Pole,
  default:Pole.PROJECT})
  pole: Pole;
  //type
  @Column({
  type: 'enum',
  enum:UserType,
  default:UserType.MEMBER})
  Type: UserType;
  //number of projects
  @Column()
  numberOfProjects: number;

  //Skills
  @ManyToMany(() => Skill, (skill) => skill.users, { cascade: true })
  @JoinTable()
  skills: Skill[];
  //Projects
  @ManyToMany(() => Project, (project) => project.members)
  projects: Project[];

    //Team leader
  @OneToMany(() => Team, (team) => team.teamLeader)
  leadTeams: Team[];

  //Project manager
  @OneToMany(() => Project, (project) => project.projectManager)
  managedProjects: Project[];

  //Team of wish user is member
  @ManyToMany(() => Team, (team) => team.members)
  team: Team[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => SessionLog, sessionLog => sessionLog.user)
sessionLogs: SessionLog[];
 
@ManyToMany(() => Event, (event) => event.attendees)
eventsAttending: Event[]

@OneToOne(() => ActivityCalendar, (activityCalendar) => activityCalendar.user)
activityCalendar: ActivityCalendar;

@OneToMany(() => Notification, (notification) => notification.user)
notifications: Notification[]

@OneToMany(() => SupportTicket, (supportTicket) => supportTicket.user)
supportTickets: SupportTicket[]

@OneToMany(() => Study, (study) => study.preparedBy)
preparedStudies: Study[];

@OneToMany(() => Sprint, (sprint) => sprint.createdBy)
sprints: Sprint[];

@OneToMany(() => SheetUser, sheetUser => sheetUser.user)
sheetUsers: SheetUser[];


}
