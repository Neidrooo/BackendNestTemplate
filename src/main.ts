import { NestFactory } from '@nestjs/core';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { Logger } from 'nestjs-pino';
import compression from 'compression';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  const logger = app.get(Logger);
  app.useLogger(logger);
  app.flushLogs();

  const configService = app.get(ConfigService);

  // Get configuration values
  const port = configService.get<number>('app.port')!;
  const environment = configService.get<string>('app.environment')!;
  const corsEnabled = configService.get<boolean>('app.cors.enabled');
  const corsOrigin = configService.get<string>('app.cors.origin')!;
  const swaggerEnabled = configService.get<boolean>('app.swagger.enabled');
  const swaggerPath = configService.get<string>('app.swagger.path')!;

  // Security
  app.use(helmet());
  app.use(compression());

  // CORS
  if (corsEnabled) {
    app.enableCors({
      origin: corsOrigin,
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    });
  }

  // Versioning
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  // Global prefix
  app.setGlobalPrefix('api');

  // Global pipes
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Global interceptors
  app.useGlobalInterceptors(new TransformInterceptor());

  // Swagger documentation
  if (swaggerEnabled && environment !== 'production') {
    const config = new DocumentBuilder()
      .setTitle(configService.get<string>('app.name')!)
      .setDescription('API documentation')
      .setVersion(configService.get<string>('app.version')!)
      .addBearerAuth()
      .addServer(`http://localhost:${port}`)
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup(swaggerPath, app, document, {
      swaggerOptions: {
        persistAuthorization: true,
        docExpansion: 'none',
        filter: true,
        showRequestDuration: true,
      },
    });

    logger.log(`Swagger documentation available at: http://localhost:${port}/${swaggerPath}`);
  }

  // Graceful shutdown
  app.enableShutdownHooks();

  await app.listen(port);
  
  logger.log(`
    🚀 Application is running!
    🌍 Environment: ${environment}
    📍 URL: http://localhost:${port}
    📚 API Docs: http://localhost:${port}/${swaggerPath}
  `);
}

bootstrap().catch((error) => {
  console.error(`❌ Error starting server: ${error.message}`, error.stack);
  process.exit(1);
});
