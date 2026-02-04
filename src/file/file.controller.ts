import { Controller, Post, Body, Delete, Get, Query, HttpCode, HttpStatus, UseInterceptors, UploadedFile, BadRequestException } from '@nestjs/common';
import { FileService } from './file.service';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Multer } from 'multer';

@Controller('files')
export class FileController {
  constructor(private readonly fileService: FileService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file')) 
  async upload(@UploadedFile() file: Multer.File) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }
    
    return await this.fileService.uploadFiles(file);
  }

  @Get('view')
  async getSignedUrl(@Query('key') key: string) {
    return await this.fileService.getSignedUrl(key);
  }

  @Delete()
  @HttpCode(HttpStatus.NO_CONTENT) 
  async remove(@Body('keys') keys: string | string[]) {
    await this.fileService.deleteFiles(keys);
  }
}