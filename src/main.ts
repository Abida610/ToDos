import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { authMiddleware } from './to-do/auth/middleware';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(['/todos'], authMiddleware); 
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
