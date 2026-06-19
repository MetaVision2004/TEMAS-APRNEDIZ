import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Aprendiz } from '../aprendices/aprendiz.entity';
import { Categoria } from '../categorias/categoria.entity';

@Entity('temas')
export class Tema {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 255 })
  nombre: string;

  @Column({ type: 'int', default: 0 })
  posicion: number;

  @ManyToOne(() => Aprendiz, (aprendiz) => aprendiz.temas, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'aprendiz_id' })
  aprendiz: Aprendiz;

  @Column({ name: 'aprendiz_id' })
  aprendizId: string;

  @ManyToOne(() => Categoria, (categoria) => categoria.temas, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'categoria_id' })
  categoria: Categoria | null;

  @Column({ name: 'categoria_id', nullable: true })
  categoriaId: string | null;

  @CreateDateColumn({ name: 'creado_en' })
  creadoEn: Date;
}
