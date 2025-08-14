
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  JoinTable,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { Client } from '../../clients/entities/client.entity';
import { Task } from '../../tasks/entities/task.entity';
import { Event } from '../../events/entities/event.entity'; 
import { Notification } from 'src/notifications/entities/notification.entity';
import { Study } from '../../study/entities/study.entity';
import { Sprint } from 'src/sprint/entities/sprint.entity';
import { KPI } from 'src/kpi/entities/kpi.entity'; 
import { Invoice } from 'src/invoice/entities/invoice.entity';
import { Sheet } from 'src/sheet/entities/sheet.entity';
import { RiskAssessment } from 'src/risk-assesment/entities/risk-assesment.entity';

export enum Type {
  INTERNAL = 'internal',
  EXTERNAL = 'external',
}

export enum ProjectPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}

export enum ProjectStatus {
  NOT_STARTED = 'not_started',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

@Entity('projects')
export class Project {
  //id
  @PrimaryGeneratedColumn('uuid')
  id: string;
  //name
  @Column()
  name: string;
  //type
  @Column({
  type: 'enum',
  enum:Type,
  default:Type.INTERNAL})
  type:Type;
  //members
  @ManyToMany(() => User, (user) => user.projects, { cascade: true })
  @JoinTable() 
  members: User[];
  //project manager
  @ManyToOne(() => User, (user) => user.managedProjects, { nullable: false })
  projectManager: User;
  //client
  @ManyToOne(() => Client, (client) => client.projects, { nullable: false })
  client: Client;
/* // once you add tech class
  @ManyToMany(() => Tech)
  @JoinTable()
  technologies: Tech[];*/

  //many tasks to one project
  @OneToMany(() => Task, (task) => task.project)
  tasks: Task[];
  //deadline
  @Column({ type: 'date' })
  deadline: Date;
  //estimated time
  @Column('int')
  estimatedTime: number;
  //Progress
  @Column('int') 
  progress: number;
  @Column({
    type: 'enum',
    enum: ProjectPriority,
  })
  priority: ProjectPriority;

  @Column({
    type: 'enum',
    enum: ProjectStatus,
  })
  status: ProjectStatus;

  @OneToMany(() => Event, (event) => event.project)
  events: Event[];

  @OneToMany(() => Notification, (notification) => notification.project)
  notifications: Notification[]

  @OneToMany(() => Study, (study) => study.project)
  studies: Study[]

  @OneToMany(() => Sprint, (sprint) => sprint.project)
  sprints: Sprint[]

  @OneToMany(() => KPI, (kpi) => kpi.project)
  kpis: KPI[];

  @OneToMany(() => Invoice, (invoice) => invoice.project)
  invoices: Invoice[];

  @OneToMany(() => Sheet, sheet => sheet.project)
  sheets: Sheet[];

  @OneToMany(() => RiskAssessment, (riskAssessment) => riskAssessment.project)
  riskAssessments: RiskAssessment[]
}
