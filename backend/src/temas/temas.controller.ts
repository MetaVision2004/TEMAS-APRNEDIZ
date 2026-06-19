import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { TemasService } from './temas.service';
import { CreateTemaDto } from './dto/create-tema.dto';
import { UpdateTemaDto } from './dto/update-tema.dto';

@Controller('temas')
export class TemasController {
  constructor(private readonly temasService: TemasService) {}

  @Post()
  create(@Body() dto: CreateTemaDto) {
    return this.temasService.create(dto);
  }

  @Get('ranking/top10')
  getTop10Ranking() {
    return this.temasService.getTop10CategoriesByPopularity();
  }

  @Get('ranking/top5')
  getTop5TemasRanking() {
    return this.temasService.getTop5TemasByPoints();
  }

  @Get()
  findAll(@Query('aprendizId') aprendizId?: string) {
    if (aprendizId) {
      return this.temasService.findByAprendiz(aprendizId);
    }
    return this.temasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.temasService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateTemaDto) {
    return this.temasService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.temasService.remove(id);
  }
}
