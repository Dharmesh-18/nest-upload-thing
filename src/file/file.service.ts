import { Injectable, Logger, InternalServerErrorException, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { UTApi } from 'uploadthing/server';
import type { File as MulterFile } from 'multer';

@Injectable()
export class FileService implements OnModuleInit {
  private utapi: UTApi;
  private readonly logger = new Logger(FileService.name);

  constructor(private configService: ConfigService) {}

  onModuleInit() {
    const token = this.configService.get<string>('UPLOADTHING_TOKEN');
    
    if (!token) {
      this.logger.error('UPLOADTHING_TOKEN is missing in .env');
      throw new Error('UploadThing Token not found');
    }

    this.utapi = new UTApi({ token });
    this.logger.log('UploadThing UTApi initialized successfully.');
  }

  // --- Utility Methods ---

  async uploadFiles(file: MulterFile) {
    try {
      // Convert Multer Buffer to a Web File object
      const fileData = new File([file.buffer], file.originalname, {
        type: file.mimetype,
      });

      const response = await this.utapi.uploadFiles(fileData);
      
      if (response.error) {
        throw new Error(response.error.message);
      }

      return response.data;
    } catch (error) {
      this.logger.error(`Upload failed: ${error.message}`);
      throw new InternalServerErrorException('UploadThing integration failed');
    }
  }

  async deleteFiles(fileKeys: string | string[]) {
    try {
      const keys = Array.isArray(fileKeys) ? fileKeys : [fileKeys];
      return await this.utapi.deleteFiles(keys);
    } catch (error) {
      this.logger.error(`Delete failed: ${error.message}`);
      throw new InternalServerErrorException('File deletion failed');
    }
  }

  async getSignedUrl(fileKey: string) {
    try {
      const { url } = await this.utapi.getSignedURL(fileKey, {
        expiresIn: 10,  // seconds
      });
      return { url };
    } catch (error) {
      this.logger.error(`Signed URL error: ${error.message}`);
      throw new InternalServerErrorException('Secure link generation failed');
    }
  }
}