import { PartialType } from '@nestjs/mapped-types';
import { CreateJurnalDto } from './create-jurnal.dto.js';

export class UpdateJurnalDto extends PartialType(CreateJurnalDto) {}