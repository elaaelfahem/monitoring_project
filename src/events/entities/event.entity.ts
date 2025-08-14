import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable, ManyToOne } from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { Project } from '../../projects/entities/project.entity';
import { ActivityCalendar } from '../../activity-calendar/entities/activity-calendar.entity';

@Entity()
export class Event {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'timestamp' })
  startDateTime: Date;

  @Column({ type: 'timestamp' })
  endDateTime: Date;

  @ManyToMany(() => User)
  @JoinTable()
  attendees: User[];

  @ManyToOne(() => Project, (project) => project.events, { nullable: false })
  project: Project;

  @ManyToOne(() => ActivityCalendar, (activityCalendar) => activityCalendar.events)
activityCalendar: ActivityCalendar;
}
