import { NestFactory } from '@nestjs/core';
import { PostsModule } from './posts.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    PostsModule,
    {
      transport: Transport.TCP,
      options: { host: '127.0.0.1', port: 4002 },
    },
  );

  await app.listen();
  console.log('📝 Posts microservice escuchando en puerto 4002');
}
bootstrap();
