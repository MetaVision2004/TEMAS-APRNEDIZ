import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateAprendizDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  nombre: string;
}
