import { GetSecretValueCommand } from '@aws-sdk/client-secrets-manager';
import { Injectable, Logger } from '@nestjs/common';
import { SecretsManagerClient } from '@aws-sdk/client-secrets-manager';
import { ConfigService } from '@nestjs/config';
import {
  TypeOrmModuleAsyncOptions,
  TypeOrmModuleOptions,
} from '@nestjs/typeorm';

@Injectable()
export class AwsService {
  private readonly logger = new Logger('AwsService');
  private readonly LOCAL_CONFIG: TypeOrmModuleOptions = {
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: 'sample_pw',
    database: 'postgres',
    autoLoadEntities: true,
    synchronize: true,
    logging: true,
  };

  constructor(private readonly configService: ConfigService) {}

  async getRDSCredentials() {
    const requestId = `rds-cred-${Date.now()}`;
    const startTime = Date.now();

    try {
      const secretArn = this.configService.get<string>('DB_SECRET_ARN');
      const awsRegion = this.configService.get<string>('AWS_REGION');

      if (!secretArn) {
        this.logger.warn(
          'DB_SECRET_ARN not configured, falling back to local config',
          {
            requestId,
          },
        );
        return this.LOCAL_CONFIG;
      }

      this.logger.log('Creating SecretsManager client', {
        requestId,
        region: awsRegion,
      });
      const client = new SecretsManagerClient({ region: awsRegion });

      this.logger.log('Sending GetSecretValueCommand to AWS Secrets Manager', {
        requestId,
      });
      const command = new GetSecretValueCommand({ SecretId: secretArn });

      const secretFetchStart = Date.now();
      const data = await client.send(command);
      const secretFetchDuration = Date.now() - secretFetchStart;

      this.logger.log('Successfully fetched secret from AWS Secrets Manager', {
        requestId,
        duration: secretFetchDuration,
      });

      if (!data.SecretString) {
        throw new Error('SecretString is empty or undefined');
      }

      const credentials = JSON.parse(data.SecretString);

      return {
        type: 'postgres' as const,
        host: credentials.host,
        port: credentials.port,
        username: credentials.username,
        password: credentials.password,
        database: credentials.dbname,
        autoLoadEntities: true,
        synchronize: false,
        logging: true,
        connectTimeoutMS: 30000,
        retryAttempts: 3,
        retryDelay: 3000,
        extra: {
          connectionTimeoutMillis: 30000,
          idleTimeoutMillis: 30000,
          max: 1,
          ssl: { rejectUnauthorized: false },
        },
      };
    } catch (error) {
      const totalDuration = Date.now() - startTime;

      this.logger.error('RDS credentials fetch failed', error as Error, {
        requestId,
        duration: totalDuration,
      });

      return this.LOCAL_CONFIG;
    }
  }
}
