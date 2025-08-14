import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { Project } from '../../projects/entities/project.entity';

export enum NotificationType {
  JOIN_REQUEST = 'join_request',
  TASK_ASSIGNMENT = 'task_assignment',
  AI_DECISION = 'ai_decision',
  TICKET_UPDATE = 'ticket_update',
  SYSTEM_ALERT = 'system_alert',
}



@Entity('notifications')
export class Notification {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'enum',
    enum: NotificationType,
  })
  type: NotificationType;

  @Column()
  message: string;

  @CreateDateColumn()
  date: Date;

  @Column({ default: false })
  isRead: boolean;

  @Column({ default: false })
  isArchived: boolean;

  @ManyToOne(() => User, (user) => user.notifications, { nullable: false, onDelete: 'CASCADE' })
  user: User;

  @ManyToOne(() => Project, (project) => project.notifications, { nullable: false, onDelete: 'CASCADE' })
  project: Project;
}
