import { ChildEntity, ManyToOne } from 'typeorm';
import { Sheet } from '../../sheet/entities/sheet.entity';
import { User } from '../../user/entities/user.entity';

@ChildEntity()
export class SheetUser extends Sheet {
  @ManyToOne(() => User, user => user.sheetUsers, { nullable: false })
  user: User;
}
