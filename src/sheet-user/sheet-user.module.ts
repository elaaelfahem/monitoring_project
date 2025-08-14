import { Module } from '@nestjs/common';
import { SheetUserService } from './sheet-user.service';
import { SheetUserController } from './sheet-user.controller';

@Module({
  controllers: [SheetUserController],
  providers: [SheetUserService],
})
export class SheetUserModule {}
