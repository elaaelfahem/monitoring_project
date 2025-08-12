
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  JoinTable,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { Client } from '../../clients/entities/client.entity';
import { Task } from '../../tasks/entities/task.entity';

@Entity('projects')
export class Project {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;
//enum
  @Column()
  type: string;

  
@ManyToMany(() => User, (user) => user.projects, { cascade: true })
  @JoinTable() 
  members: User[];

@ManyToOne(() => User, (user) => user.managedProjects, { nullable: false })
  projectManager: User;

  @ManyToOne(() => Client, (client) => client.projects, { nullable: false })
  client: Client;

 @OneToMany(() => Task, (task) => task.project)
  tasks: Task[];
  @Column({ type: 'date', nullable: true })
  deadline?: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
