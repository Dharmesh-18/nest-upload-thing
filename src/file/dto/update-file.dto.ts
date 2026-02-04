import { PartialType } from '@nestjs/mapped-types';
import { CreateFileDto } from './create-file.dto';
import { IsString, IsNotEmpty } from '@nestjs/class-validator';

export class UpdateFileDto extends PartialType(CreateFileDto) {
  @IsString()
  @IsNotEmpty()
  oldFileKey: string; // Required to ensure we clean up storage
}