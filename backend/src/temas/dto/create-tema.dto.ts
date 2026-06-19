import { IsNotEmpty, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';

export class CreateTemaDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  nombre: string;

  @IsUUID()
  @IsNotEmpty()
  aprendizId: string;

  @IsUUID()
  @IsOptional()
  categoriaId?: string;

}
