import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AprendicesModule } from './aprendices/aprendices.module';
import { TemasModule } from './temas/temas.module';
import { CategoriasModule } from './categorias/categorias.module';
import { Aprendiz } from './aprendices/aprendiz.entity';
import { Tema } from './temas/tema.entity';
import { Categoria } from './categorias/categoria.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        url: config.get<string>('DATABASE_URL'),
        entities: [Aprendiz, Tema, Categoria],
        ssl: { rejectUnauthorized: false },
        synchronize: config.get<string>('NODE_ENV') !== 'production',
      }),
    }),
    AprendicesModule,
    TemasModule,
    CategoriasModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
