import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { AprendicesService } from './aprendices.service';
import { CreateAprendizDto } from './dto/create-aprendiz.dto';
import { UpdateAprendizDto } from './dto/update-aprendiz.dto';

@Controller('aprendices')
export class AprendicesController {
  constructor(private readonly aprendicesService: AprendicesService) {}

  @Post()
  create(@Body() dto: CreateAprendizDto) {
    return this.aprendicesService.create(dto);
  }

  @Get()
  findAll() {
    return this.aprendicesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.aprendicesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateAprendizDto) {
    return this.aprendicesService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.aprendicesService.remove(id);
  }
}
