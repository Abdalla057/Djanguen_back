/* eslint-disable prettier/prettier */
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Page } from '../page/page.entite';
import { PageController } from "../page/page.controller";



@Module({
  imports: [TypeOrmModule.forFeature([Page])],
  controllers: [PageController],

})
export class PageModule {}
