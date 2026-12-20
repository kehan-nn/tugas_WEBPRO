import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module.js';
import { JurnalModule } from './jurnal/jurnal.module.js';

@Module({
  imports: [PrismaModule, JurnalModule],
})
export class AppModule {}