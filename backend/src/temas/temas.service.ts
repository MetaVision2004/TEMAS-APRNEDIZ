import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tema } from './tema.entity';
import { Categoria } from '../categorias/categoria.entity';
import { CreateTemaDto } from './dto/create-tema.dto';
import { UpdateTemaDto } from './dto/update-tema.dto';

@Injectable()
export class TemasService {
  constructor(
    @InjectRepository(Tema)
    private readonly temaRepository: Repository<Tema>,
    @InjectRepository(Categoria)
    private readonly categoriaRepository: Repository<Categoria>,
  ) {}

  create(dto: CreateTemaDto) {
    const tema = this.temaRepository.create(dto);
    return this.temaRepository.save(tema);
  }

  findAll() {
    return this.temaRepository.find({
      relations: { aprendiz: true },
      order: { creadoEn: 'DESC' },
    });
  }

  findByAprendiz(aprendizId: string) {
    return this.temaRepository.find({
      where: { aprendizId },
      order: { creadoEn: 'DESC' },
    });
  }

  async findOne(id: string) {
    const tema = await this.temaRepository.findOne({
      where: { id },
      relations: { aprendiz: true },
    });
    if (!tema) {
      throw new NotFoundException(`Tema ${id} no encontrado`);
    }
    return tema;
  }

  async update(id: string, dto: UpdateTemaDto) {
    const tema = await this.findOne(id);
    Object.assign(tema, dto);
    return this.temaRepository.save(tema);
  }

  async remove(id: string) {
    const tema = await this.findOne(id);
    await this.temaRepository.remove(tema);
    return { id, eliminado: true };
  }

  async getTop10CategoriesByPopularity() {
    const top10 = await this.categoriaRepository
      .createQueryBuilder('categoria')
      .leftJoinAndSelect('categoria.temas', 'temas')
      .addSelect('COUNT(temas.id)', 'total')
      .groupBy('categoria.id')
      .orderBy('total', 'DESC')
      .limit(10)
      .getRawAndEntities();

    return top10.entities.map((cat, idx) => ({
      posicion: idx + 1,
      nombre: cat.nombre,
      color: cat.color,
      id: cat.id,
      total: top10.raw[idx].total || 0,
    }));
  }

  async getTop5TemasByPoints() {
    const temas = await this.temaRepository
      .createQueryBuilder('t')
      .leftJoinAndSelect('t.aprendiz', 'aprendiz')
      .orderBy('t.posicion', 'ASC')
      .limit(5)
      .getMany();

    return temas.map((t, idx) => ({
      posicion: idx + 1,
      id: t.id,
      nombre: t.nombre,
      aprendiz: t.aprendiz ? t.aprendiz.nombre : null,
    }));
  }
}
