import { join } from 'path'; //en Node
import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { PokemonModule } from './pokemon/pokemon.module.js';
import { CommonModule } from './common/common.module.js';
import { SeedModule } from './seed/seed.module.js';
import { EnvConfiguration } from './config/app.config.js';
import { JoiValidationSchema } from './config/joi.validation.js';

@Module({
  imports: [

    // ! OBLIGATORIO QUE VAYA PRIMERO PARA QUE PUEDA LEER LA VARIABLE DE ENTORNO, POR EJEMPLO "MONGODB"
    ConfigModule.forRoot({
      load: [ EnvConfiguration ],
      validationSchema: JoiValidationSchema,
    }), 

    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(),'public'),
      exclude: ['/api/{*splat}'],
    }),

    // ! Deprecated
    // MongooseModule.forRoot(process.env.MONGODB!),

    // ! Modo Actual
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGODB'),
//        dbName: 'pokemonsdb',
      }),
    }),
    
    PokemonModule,

    CommonModule,

    SeedModule
  ],
})
export class AppModule {}
