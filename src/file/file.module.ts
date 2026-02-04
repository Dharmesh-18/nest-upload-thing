import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config'; // Import this
import { FileService } from './file.service';
import { FileController } from './file.controller';

@Module({
  imports: [ConfigModule], // Add this here
  controllers: [FileController],
  providers: [FileService],
  exports: [FileService] // Good practice to export if other modules need it
})
export class FileModule {}