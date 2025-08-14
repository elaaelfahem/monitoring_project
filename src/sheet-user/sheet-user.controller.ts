import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SheetUserService } from './sheet-user.service';
import { CreateSheetUserDto } from './dto/create-sheet-user.dto';
import { UpdateSheetUserDto } from './dto/update-sheet-user.dto';

@Controller('sheet-user')
export class SheetUserController {
  constructor(private readonly sheetUserService: SheetUserService) {}

  @Post()
  create(@Body() createSheetUserDto: CreateSheetUserDto) {
    return this.sheetUserService.create(createSheetUserDto);
  }

  @Get()
  findAll() {
    return this.sheetUserService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.sheetUserService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSheetUserDto: UpdateSheetUserDto) {
    return this.sheetUserService.update(+id, updateSheetUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sheetUserService.remove(+id);
  }
}
