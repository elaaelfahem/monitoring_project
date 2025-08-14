import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Project } from '../../projects/entities/project.entity';
import { Sprint } from 'src/sprint/entities/sprint.entity';
export enum TaskStatus {
  TODO = 'todo',
  IN_PROGRESS = 'in_progress',
  DONE = 'done',
}

export enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}

@Entity('tasks')
export class Task {
  //id
  @PrimaryGeneratedColumn('uuid')
  id: string;
  //name
  @Column()
  Name: string;

  @Column({ type: 'text' })
  description: string;

  @Column({
    type: 'enum',
    enum: TaskStatus,
  })
  status: TaskStatus;

  @Column({
    type: 'enum',
    enum: Priority,
  })
  priority: Priority;

  // Store tags as a simple string array
  @Column('simple-array', { nullable: true })
  tags?: string[];

  @ManyToOne(() => Project, (project) => project.tasks, { nullable: false })
  project: Project;

  @ManyToOne(() => Task, (task) => task.subTasks, { nullable: true })
  parentTask?: Task;

  @OneToMany(() => Task, (task) => task.parentTask)
  subTasks: Task[];

  @Column({ type: 'date', nullable: true })
  deadline?: Date;

  @ManyToOne(() => Sprint, (sprint) => sprint.tasks, { onDelete: 'CASCADE' })
  sprint: Sprint;

}
