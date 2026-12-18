import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api/v2')

  app.useGlobalPipes(
    new ValidationPipe({
      // ! Remueve los datos que van de más en el body de la request
      // ! Y unicamente envía lo que se ha especificado en el DTO
      whitelist: true,

      // ! Si hay datos de más en el body de la request tira un error
      // ! Indicando que la propiedad no debería de existir
      forbidNonWhitelisted: true,

      transform: true,

      // ! Excluye los campos undefined
      transformOptions: {
        exposeUnsetFields: false,
        enableImplicitConversion: true,
      },


    })
  );

  await app.listen(process.env.PORT!, '0.0.0.0');
  console.log(`App running on port ${ process.env.PORT }`)
}
await bootstrap();
