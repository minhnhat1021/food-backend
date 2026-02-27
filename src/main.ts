import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { TransformInterceptor } from './transform.interceptor';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    // app.enableCors({});

    app.enableCors({
        origin: process.env.FRONTEND_URL || 'http://localhost:8000',
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    });
    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,
            forbidNonWhitelisted: true,
            transform: true,
            transformOptions: { enableImplicitConversion: true },
        }),
    );
    // đặt prefix cho toàn bộ API (/api/v1)
    app.useGlobalInterceptors(new TransformInterceptor());
    app.setGlobalPrefix('api/v1');
    const config = new DocumentBuilder()
        .setTitle('Food')
        .setDescription('Food')
        .setVersion('0.1')
        .addTag('minhnhat.dev')
        .addBearerAuth()
        .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/v1/docs', app, document);
    await app.listen(process.env.PORT).then(() => {
        console.log('app đã lên rồi', process.env.PORT);
      });
}
bootstrap();
