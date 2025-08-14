import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { Project } from '../../projects/entities/project.entity';
import { Client } from '../../clients/entities/client.entity';
import { BillItem } from '../../bill-item/entities/bill-item.entity';

@Entity('invoices')
export class Invoice {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Project, (project) => project.invoices, { nullable: false, onDelete: 'CASCADE' })
  project: Project;

  @ManyToOne(() => Client, (client) => client.invoices, { nullable: false, onDelete: 'CASCADE' })
  client: Client;

  @Column('simple-array')
  needs: string[];

  @Column('float')
  basePrice: number;

  @Column('float')
  discountRate: number;

  @Column('float')
  finalPrice: number;

  @OneToMany(() => BillItem, (billItem) => billItem.invoice, { cascade: true })
  billItems: BillItem[];
}
