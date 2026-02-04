import { IsString, IsNotEmpty, IsOptional, IsArray } from '@nestjs/class-validator';

export class CreateFileDto {
  @IsString()
  @IsNotEmpty()
  // The 'key' provided by UploadThing after a successful client-side upload
  fileKey: string;

  @IsString()
  @IsOptional()
  fileName?: string;
}

export class UploadServerFileDto {
  // Use this if you are sending raw files to your NestJS backend to be forwarded
  @IsArray()
  @IsNotEmpty()
  files: any[]; 
}