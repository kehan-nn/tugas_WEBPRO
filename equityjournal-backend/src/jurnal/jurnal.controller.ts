import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import type { JwtPayload } from '../auth/jwt-payload.js';
import { JurnalService } from './jurnal.service.js';
import { CreateJurnalDto } from './dto/create-jurnal.dto.js';
import { UpdateJurnalDto } from './dto/update-jurnal.dto.js';

// Semua endpoint /jurnal adalah endpoint privat: wajib membawa JWT yang valid
@UseGuards(JwtAuthGuard)
@Controller('jurnal')
export class JurnalController {
  constructor(private readonly jurnalService: JurnalService) {}

  @Post()
  create(@CurrentUser() user: JwtPayload, @Body() createJurnalDto: CreateJurnalDto) {
    return this.jurnalService.create(user.sub, createJurnalDto);
  }

  @Get()
  findAll(@CurrentUser() user: JwtPayload, @Query('status') status?: string, @Query('ticker') ticker?: string) {
    return this.jurnalService.findAll(user.sub, status, ticker);
  }

  // Harus di atas ':id' supaya "statistik" tidak dianggap sebagai id
  @Get('statistik')
  statistik(@CurrentUser() user: JwtPayload) {
    return this.jurnalService.statistik(user.sub);
  }

  @Get(':id')
  findOne(@CurrentUser() user: JwtPayload, @Param('id', ParseIntPipe) id: number) {
    return this.jurnalService.findOne(user.sub, id);
  }

  @Patch(':id')
  update(
    @CurrentUser() user: JwtPayload,
    @Param('id', ParseIntPipe) id: number,
    @Body() updateJurnalDto: UpdateJurnalDto,
  ) {
    return this.jurnalService.update(user.sub, id, updateJurnalDto);
  }

  @Delete(':id')
  remove(@CurrentUser() user: JwtPayload, @Param('id', ParseIntPipe) id: number) {
    return this.jurnalService.remove(user.sub, id);
  }
}