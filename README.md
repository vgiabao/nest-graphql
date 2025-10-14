# GraphQL Coffee - NestJS Serverless Application

A serverless NestJS GraphQL application deployed on AWS Lambda with Lambda Layers for optimized deployment.

## 🚀 Features

- **NestJS Framework**: Modern Node.js framework with TypeScript
- **GraphQL API**: Code-first GraphQL implementation with Apollo Server
- **Serverless Architecture**: Deployed on AWS Lambda for cost-effective scaling
- **Lambda Layers**: Optimized deployment with shared dependencies layer
- **Database**: Aurora PostgreSQL Serverless v2 for automatic scaling
- **Infrastructure as Code**: Complete AWS infrastructure with Serverless Framework

## 🏗️ Architecture

### Lambda Layer Strategy

This project implements a **Lambda Layer** pattern to optimize deployment:

- **Main Function**: Contains only business logic (~183KB)
- **Shared Layer**: Contains all dependencies (~1MB compressed)
- **Benefits**: Faster deployments, reduced cold starts, shared dependencies across functions

### Infrastructure

- **AWS Lambda**: Serverless compute with VPC configuration
- **Aurora PostgreSQL Serverless v2**: Auto-scaling database
- **API Gateway**: HTTP API for GraphQL endpoint
- **CloudFormation**: Infrastructure management

## 📋 Prerequisites

- Node.js 20+
- AWS CLI configured with appropriate permissions
- Serverless Framework CLI (`npm install -g serverless`)

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Copy and configure environment
cp config/config.yml.example config/config.yml
# Edit config.yml with your database credentials and settings
```

## 🚀 Deployment

### 1. Deploy Lambda Layer (First Time)

```bash
# Deploy shared dependencies layer
npm run deploy:layer
```

### 2. Deploy Main Application

```bash
# Deploy the main GraphQL application
npm run deploy
```

### 3. Subsequent Updates

```bash
# For code changes (no dependency changes)
npm run deploy

# For dependency changes, redeploy layer first
npm run deploy:layer
npm run deploy
```

## 🏃‍♂️ Local Development

```bash
# Start in development mode
npm run start:dev

# Start with local configuration
npm run start
```

## 📂 Project Structure

```
├── src/                    # Application source code
│   ├── coffees/           # Coffee domain (resolvers, services, entities)
│   ├── common/            # Shared components (scalars, etc.)
│   └── main.ts            # Lambda handler & local server
├── config/                # Configuration files
├── layer-package.json     # Dependencies for Lambda layer
├── layer.yml             # Lambda layer deployment config
├── serverless.yml        # Main application deployment config
└── deploy-layer.sh       # Layer deployment script
```

## 🔧 Layer Management

This project uses a **Lambda Layer strategy** for optimal deployment:

- **Layer contents**: All runtime dependencies (NestJS, GraphQL, TypeORM, etc.)
- **Function contents**: Only business logic and compiled code
- **Benefits**:
  - Reduced deployment size (183KB vs 10MB+)
  - Faster cold starts
  - Reusable across multiple functions

### Layer Commands

```bash
# Deploy layer with updated dependencies
npm run deploy:layer

# Check layer contents locally
ls nodejs/node_modules/
```

## 🗃️ Database

- **Aurora PostgreSQL Serverless v2**: Automatically scales based on demand
- **TypeORM**: Database ORM with entity management
- **Migrations**: Automatic schema generation

## 📊 GraphQL API

Access the GraphQL playground at your deployed endpoint:

```
https://your-api-id.execute-api.ap-southeast-1.amazonaws.com/
```

Example queries:

```graphql
query {
  coffees {
    id
    name
    brand
    flavors {
      name
    }
  }
}
```

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 📝 Configuration

Create `config/config.yml` with:

```yaml
DB_HOST: your-db-host
DB_PORT: 5432
DB_NAME: coffee_db
DB_USER: your-username
DB_PASSWORD: your-password
NODE_ENV: production
```

## 🚨 Important Notes

- **Layer Size Limit**: AWS Lambda layers have a 250MB unzipped limit
- **VPC Configuration**: Database access requires VPC setup (included)
- **Cold Starts**: First request may take longer due to Lambda cold start
- **Secrets**: Never commit `config/config.yml` - use environment variables in production

## 📚 Resources

- [NestJS Documentation](https://docs.nestjs.com)
- [Serverless Framework](https://www.serverless.com/framework/docs/)
- [AWS Lambda Layers](https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html)
- [GraphQL](https://graphql.org/)

## 📄 License

This project is [MIT licensed](LICENSE).
