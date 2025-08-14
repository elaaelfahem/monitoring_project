import { Entity, Column, OneToMany, ManyToOne, OneToOne, JoinColumn } from 'typeorm';
import { Task } from '../../tasks/entities/task.entity';
import { Event } from '../../events/entities/event.entity';
import { User } from '../../user/entities/user.entity';

@Entity()
export class ActivityCalendar extends Task {
  @Column({ type: 'date' })
  date: Date;

  @OneToMany(() => Event, (event) => event.activityCalendar, { cascade: true })
  events: Event[];

  @OneToOne(() => User, (user) => user.activityCalendar, { nullable: false })
  @JoinColumn()
  user: User;
}
