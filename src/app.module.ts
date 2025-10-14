import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { CoffeesModule } from './coffees/coffees.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DateScalar } from './common/scalars/date.scalar';
import { PubSubModule } from './pub-sub/pub-sub.module';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        const config = {
          type: 'postgres' as const,
          host: configService.get<string>('DB_HOST', 'localhost'),
          port: configService.get<number>('DB_PORT', 5432),
          username: configService.get<string>('DB_USER', 'postgres'),
          password: configService.get<string>('DB_PASSWORD'),
          database: configService.get<string>('DB_NAME', 'postgres'),
          autoLoadEntities: true,
          synchronize: true, // Not for production
          logging: true,
        };
        console.log('Database config:', JSON.stringify(config, null, 2));
        return config;
      },
    }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      typePaths: ['dist/**/*.graphql', 'src/**/*.graphql'],
      definitions: {
        path: '/tmp/graphql-types.ts',
        outputAs: 'class',
      },
      introspection: true,
      playground: false, // Disabled for production
    }),
    CoffeesModule,
    PubSubModule,
  ],
  providers: [AppService, DateScalar],
})
export class AppModule {}
