/* eslint-disable prettier/prettier */
/* eslint-disable prettier/prettier */
import {
  Controller,
  Post,
  Body,
  Put,
  Delete,
  Param,
  ParseIntPipe,
  Get,
  Query,
  UseGuards,
  BadRequestException,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { CreateAdminDto } from './AdminDTO';
import { CreateLivreDto } from 'src/Livre/livre.dto';
import { CreateAudioDto } from 'src/Audio/audio.dto';
import { JwtAuthGuard } from 'src/auth/JWTAuthGuard';
import { UpdateChapitreDto } from 'src/Chapitre/update.dto';
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  // === AUTHENTIFICATION ===

  @Post('create')
  async createAdmin(@Body() dto: CreateAdminDto) {
    if (!dto.password) {
      throw new BadRequestException('Password is required');
    }
    return this.adminService.create(dto);
  }

  @Get('test')
  async testFindAdmin(@Query('email') email: string) {
    const admin = await this.adminService.findByEmail(email);
    return admin ?? { message: 'Admin non trouvé' };
  }

  // === LIVRES ===

  @UseGuards(JwtAuthGuard)
  @Post('livres')
  async ajouterLivre(@Body() data: CreateLivreDto) {
    return this.adminService.ajouterLivre(data);
  }

  @UseGuards(JwtAuthGuard)
  @Put('livres/:id')
  async modifierLivre(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: CreateLivreDto,
  ) {
    return this.adminService.modifierLivre(id, data);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('livres/:id')
  async supprimerLivre(@Param('id', ParseIntPipe) id: number) {
    return this.adminService.supprimerLivre(id);
  }

  @Get('livres')
  async getAllLivres() {
    return this.adminService.getAllLivres();
  }

  @Get('livres/:id')
  async getLivreById(@Param('id', ParseIntPipe) id: number) {
    return this.adminService.getLivreById(id);
  }

  // === CHAPITRES ===

  @UseGuards(JwtAuthGuard)
  @Post('chapitres')
  async ajouterChapitre(@Body() data: UpdateChapitreDto) {
    return this.adminService.ajouterChapitre(data);
  }

  @UseGuards(JwtAuthGuard)
  @Put('chapitres/:id')
  async modifierChapitre(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateChapitreDto,
  ) {
    return this.adminService.modifierChapitre(id, data);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('chapitres/:id')
  async supprimerChapitre(@Param('id', ParseIntPipe) id: number) {
    return this.adminService.supprimerChapitre(id);
  }

  // === AUDIOS ===

  @UseGuards(JwtAuthGuard)
  @Post('audios')
  async ajouterAudio(@Body() data: CreateAudioDto) {
    return this.adminService.ajouterAudio(data);
  }

  @UseGuards(JwtAuthGuard)
  @Put('audios/:id')
  async modifierAudio(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: CreateAudioDto,
  ) {
    return this.adminService.modifierAudio(id, data);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('audios/:id')
  async supprimerAudio(@Param('id', ParseIntPipe) id: number) {
    return this.adminService.supprimerAudio(id);
  }
}
 