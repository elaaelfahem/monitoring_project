import { ChildEntity, ManyToOne } from 'typeorm';
import { Sheet } from '../../sheet/entities/sheet.entity';
import { Client } from '../../clients/entities/client.entity';

@ChildEntity()
export class SheetClient extends Sheet {
  @ManyToOne(() => Client, client => client.sheetClients, { nullable: false })
  client: Client;
}
