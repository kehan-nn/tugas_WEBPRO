import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { JurnalService } from './jurnal.service.js';
import { CreateJurnalDto } from './dto/create-jurnal.dto.js';
import { UpdateJurnalDto } from './dto/update-jurnal.dto.js';

@Controller('jurnal')
export class JurnalController {
  constructor(private readonly jurnalService: JurnalService) {}

  @Post()
  create(@Body() createJurnalDto: CreateJurnalDto) {
    return this.jurnalService.create(createJurnalDto);
  }

  @Get()
  findAll() {
    return this.jurnalService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.jurnalService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateJurnalDto: UpdateJurnalDto) {
    return this.jurnalService.update(id, updateJurnalDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.jurnalService.remove(id);
  }
}