import { Injectable } from '@nestjs/common';
import { CreateSheetUserDto } from './dto/create-sheet-user.dto';
import { UpdateSheetUserDto } from './dto/update-sheet-user.dto';

@Injectable()
export class SheetUserService {
  create(createSheetUserDto: CreateSheetUserDto) {
    return 'This action adds a new sheetUser';
  }

  findAll() {
    return `This action returns all sheetUser`;
  }

  findOne(id: number) {
    return `This action returns a #${id} sheetUser`;
  }

  update(id: number, updateSheetUserDto: UpdateSheetUserDto) {
    return `This action updates a #${id} sheetUser`;
  }

  remove(id: number) {
    return `This action removes a #${id} sheetUser`;
  }
}
