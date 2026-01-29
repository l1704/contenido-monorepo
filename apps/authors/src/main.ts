import { NestFactory } from '@nestjs/core';
import { AuthorsModule } from './authors.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AuthorsModule,
    {
      transport: Transport.TCP,
      options: { host: '127.0.0.1', port: 4001 },
    },
  );

  await app.listen();
  console.log('📚 Authors microservice escuchando en puerto 4001');
}
bootstrap();
