import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { Sheet } from '../../sheet/entities/sheet.entity';

export enum SatisfactionType {
  CLIENT = 'client',
  USER = 'user',
}

@Entity('satisfaction_rates')
export class SatisfactionRate {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: SatisfactionType,
  })
  type: SatisfactionType;

  @Column('float')
  value: number;

  @ManyToOne(() => Sheet, sheet => sheet.satisfactionRates, { nullable: false, onDelete: 'CASCADE' })
  sourceSheet: Sheet;

  @CreateDateColumn()
  createdAt: Date;
}
