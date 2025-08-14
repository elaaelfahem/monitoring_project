import { Entity, Column, ManyToOne, PrimaryGeneratedColumn, ChildEntity, OneToMany } from 'typeorm';
import { Project } from '../../projects/entities/project.entity';
import { Client } from '../../clients/entities/client.entity';
import { SatisfactionRate } from 'src/satisfaction-rate/entities/satisfaction-rate.entity';
@Entity()
export class Sheet {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'text' })
  suggestions: string;

  @Column({ type: 'text' })
  comments: string;

  @ManyToOne(() => Project, project => project.sheets, { nullable: false })
  project: Project;

  @OneToMany(() => SatisfactionRate, (satisfactionRate) => satisfactionRate.sourceSheet)
  satisfactionRates: SatisfactionRate[]
}

@ChildEntity()
export class SheetClient extends Sheet {
  @ManyToOne(() => Client, client => client.sheetClients, { nullable: false })
  client: Client;
}
