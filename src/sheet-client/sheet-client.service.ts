import { Injectable } from '@nestjs/common';
import { CreateSheetClientDto } from './dto/create-sheet-client.dto';
import { UpdateSheetClientDto } from './dto/update-sheet-client.dto';

@Injectable()
export class SheetClientService {
  create(createSheetClientDto: CreateSheetClientDto) {
    return 'This action adds a new sheetClient';
  }

  findAll() {
    return `This action returns all sheetClient`;
  }

  findOne(id: number) {
    return `This action returns a #${id} sheetClient`;
  }

  update(id: number, updateSheetClientDto: UpdateSheetClientDto) {
    return `This action updates a #${id} sheetClient`;
  }

  remove(id: number) {
    return `This action removes a #${id} sheetClient`;
  }
}
