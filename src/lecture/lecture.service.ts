/* eslint-disable prettier/prettier */
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Lecture } from "./lecture.entite";

@Injectable()
export class LectureService {
  constructor(
    @InjectRepository(Lecture)
    private readonly lectureRepo: Repository<Lecture>,
  ) {}

  /* ================================================================
     COUNT TOTAL LECTURES
  ================================================================ */

  async countLecture(): Promise<number> {
    return await this.lectureRepo.count();
  }

  /* ================================================================
     STATS
  ================================================================ */

  async getStats() {
    const total = await this.countLecture();

    return {
      total,
    };
  }
}
