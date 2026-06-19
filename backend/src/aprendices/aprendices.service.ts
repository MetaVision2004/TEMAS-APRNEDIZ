import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Aprendiz } from './aprendiz.entity';
import { CreateAprendizDto } from './dto/create-aprendiz.dto';
import { UpdateAprendizDto } from './dto/update-aprendiz.dto';

@Injectable()
export class AprendicesService {
  constructor(
    @InjectRepository(Aprendiz)
    private readonly aprendizRepository: Repository<Aprendiz>,
  ) {}

  create(dto: CreateAprendizDto) {
    const aprendiz = this.aprendizRepository.create(dto);
    return this.aprendizRepository.save(aprendiz);
  }

  findAll() {
    return this.aprendizRepository.find({
      relations: { temas: true },
      order: { creadoEn: 'DESC' },
    });
  }

  async findOne(id: string) {
    const aprendiz = await this.aprendizRepository.findOne({
      where: { id },
      relations: { temas: true },
    });
    if (!aprendiz) {
      throw new NotFoundException(`Aprendiz ${id} no encontrado`);
    }
    return aprendiz;
  }

  async update(id: string, dto: UpdateAprendizDto) {
    const aprendiz = await this.findOne(id);
    Object.assign(aprendiz, dto);
    return this.aprendizRepository.save(aprendiz);
  }

  async remove(id: string) {
    const aprendiz = await this.findOne(id);
    await this.aprendizRepository.remove(aprendiz);
    return { id, eliminado: true };
  }
}
