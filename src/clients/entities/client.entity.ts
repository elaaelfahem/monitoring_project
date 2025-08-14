import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Project } from '../../projects/entities/project.entity';
import { Invoice } from 'src/invoice/entities/invoice.entity';
import { SheetClient } from '../../sheet-client/entities/sheet-client.entity';

export enum ClientType {
  startup = 'startup',
  junior = 'JE',
  company = 'company',
}

@Entity('clients')
export class Client {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

    @Column({
    type: 'enum',
    enum: ClientType,
  })
  companyType: ClientType;

  @Column({ nullable: true })
  contactPerson?: string;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  phoneNumber?: string;

  @OneToMany(() => Project, (project) => project.client)
  projects: Project[];

  @OneToMany(() => Invoice, (invoice) => invoice.client)
  invoices: Invoice[];

  @OneToMany(() => SheetClient, (sheetClient) => sheetClient.client)
  sheetClients: SheetClient[];

}




