import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Project } from '../../projects/entities/project.entity';

@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  Name: string;

  @Column({ type: 'text', nullable: true })
  description?: string;
// enum
  @Column()
  status: string
//enum
  @Column()
  priority: string
// LIST
  @Column()
  tags: string[]

  @ManyToOne(() => Project, (project) => project.tasks, { onDelete: 'CASCADE' })
  project: Project;

  @ManyToOne(() => Task, (task) => task.subTasks, { nullable: true, onDelete: 'CASCADE' })
  parentTask?: Task;

  @OneToMany(() => Task, (task) => task.parentTask)
  subTasks: Task[];

  @CreateDateColumn()
  Deadline: Date;

}
