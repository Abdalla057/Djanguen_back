/* eslint-disable prettier/prettier */
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Lecture } from "./lecture.entite";
import { LectureService } from "./lecture.service";

@Module({
  imports: [TypeOrmModule.forFeature([Lecture])],
  providers: [LectureService],
  exports: [LectureService],
})
export class LectureModule {}