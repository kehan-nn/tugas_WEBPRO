import { Module } from '@nestjs/common';
import { JurnalModule } from './jurnal/jurnal.module.js';

@Module({
  imports: [JurnalModule],
})
export class AppModule {}