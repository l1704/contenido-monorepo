import { NestFactory } from '@nestjs/core';
import { GatewayModule } from './gateway.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(GatewayModule);

  // Conectar microservicio Authors
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.TCP,
    options: { host: '127.0.0.1', port: 4001 },
  });

  // Conectar microservicio Posts
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.TCP,
    options: { host: '127.0.0.1', port: 4002 },
  });

  await app.startAllMicroservices();
  await app.listen(3000);
  console.log('🚀 Gateway escuchando en http://localhost:3000');
}
bootstrap();
