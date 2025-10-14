import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import serverlessExpress from '@codegenie/serverless-express';
import {
  Context,
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
} from 'aws-lambda';

import { AppModule } from './app.module';

let server: any;

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS if needed
  app.enableCors();

  await app.init();

  const expressApp = app.getHttpAdapter().getInstance();
  return serverlessExpress({ app: expressApp });
}

export const handler = async (
  event: APIGatewayProxyEvent,
  context: Context,
): Promise<APIGatewayProxyResult> => {
  // Thêm try-catch để bắt lỗi khi bootstrap
  try {
    if (!server) {
      server = await bootstrap();
    }
    return server(event, context);
  } catch (error) {
    // Log lỗi ra CloudWatch
    console.error('Error during bootstrap or request handling:', error);
    // Trả về một response lỗi rõ ràng
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: 'Internal Server Error during application startup.',
        error: error.message,
      }),
    };
  }
};
