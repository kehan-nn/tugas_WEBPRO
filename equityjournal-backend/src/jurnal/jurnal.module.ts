import { Module } from '@nestjs/common';
import { JurnalService } from './jurnal.service.js';
import { JurnalController } from './jurnal.controller.js';

@Module({
  controllers: [JurnalController],
  providers: [JurnalService],
})
export class JurnalModule {}