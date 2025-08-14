import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from '../../user/entities/user.entity';

@Entity()
export class SessionLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, user => user.sessionLogs, { eager: true, onDelete: 'CASCADE' })
  user: User;

  @Column()
  action: string;

  @CreateDateColumn()
  timestamp: Date;

  @Column({ default: false })
  isSensitive: boolean;
}
