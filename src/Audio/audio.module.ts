/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { AudioService } from './audio.service';
import { AdminService } from 'src/admin/admin.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminController } from 'src/admin/admin.controller';


@Module({
  imports: [TypeOrmModule.forFeature([Audio])],
  controllers: [AdminController],
  providers: [AudioService, AdminService],
})
export class AudioModule {}


