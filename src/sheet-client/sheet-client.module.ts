import { Module } from '@nestjs/common';
import { SheetClientService } from './sheet-client.service';
import { SheetClientController } from './sheet-client.controller';

@Module({
  controllers: [SheetClientController],
  providers: [SheetClientService],
})
export class SheetClientModule {}
