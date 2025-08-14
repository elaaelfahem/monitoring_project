import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from 'typeorm';
import { Invoice } from '../../invoice/entities/invoice.entity';

@Entity('bill_items')
export class BillItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column('float')
  price: number;

  @ManyToOne(() => Invoice, (invoice) => invoice.billItems, { onDelete: 'CASCADE' })
  invoice: Invoice;
}
