import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SatisfactionRateService } from './satisfaction-rate.service';
import { CreateSatisfactionRateDto } from './dto/create-satisfaction-rate.dto';
import { UpdateSatisfactionRateDto } from './dto/update-satisfaction-rate.dto';

@Controller('satisfaction-rate')
export class SatisfactionRateController {
  constructor(private readonly satisfactionRateService: SatisfactionRateService) {}

  @Post()
  create(@Body() createSatisfactionRateDto: CreateSatisfactionRateDto) {
    return this.satisfactionRateService.create(createSatisfactionRateDto);
  }

  @Get()
  findAll() {
    return this.satisfactionRateService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.satisfactionRateService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSatisfactionRateDto: UpdateSatisfactionRateDto) {
    return this.satisfactionRateService.update(+id, updateSatisfactionRateDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.satisfactionRateService.remove(+id);
  }
}
