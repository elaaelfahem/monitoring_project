import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SheetClientService } from './sheet-client.service';
import { CreateSheetClientDto } from './dto/create-sheet-client.dto';
import { UpdateSheetClientDto } from './dto/update-sheet-client.dto';

@Controller('sheet-client')
export class SheetClientController {
  constructor(private readonly sheetClientService: SheetClientService) {}

  @Post()
  create(@Body() createSheetClientDto: CreateSheetClientDto) {
    return this.sheetClientService.create(createSheetClientDto);
  }

  @Get()
  findAll() {
    return this.sheetClientService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.sheetClientService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSheetClientDto: UpdateSheetClientDto) {
    return this.sheetClientService.update(+id, updateSheetClientDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sheetClientService.remove(+id);
  }
}
