# Lambda Layer Strategy - GraphQL Coffee

## 🎯 Overview

This project implements AWS Lambda Layers to optimize serverless deployment by separating dependencies from application code.

## 📊 Benefits Achieved

- **Deployment Size**: Reduced from 10MB+ to 183KB for main function
- **Deploy Speed**: Faster deployments when only code changes
- **Reusability**: Layer can be shared across multiple Lambda functions
- **Cost**: Lower AWS Lambda costs due to smaller deployment packages

## 🏗️ Architecture

```
┌─────────────────────────────────────┐
│           AWS Lambda Function       │
│  ┌─────────────────────────────────┐│
│  │     Application Code (183KB)    ││
│  │  • Business logic               ││
│  │  • Compiled TypeScript          ││
│  │  • GraphQL resolvers            ││
│  └─────────────────────────────────┘│
│                 │                   │
│                 ▼                   │
│  ┌─────────────────────────────────┐│
│  │      Lambda Layer (~1MB)        ││
│  │  • NestJS framework             ││
│  │  • Apollo GraphQL               ││
│  │  • TypeORM                      ││
│  │  • All node_modules             ││
│  └─────────────────────────────────┘│
└─────────────────────────────────────┘
```

## 📂 File Structure

```
├── layer-package.json      # Dependencies for layer
├── layer.yml              # Layer deployment config
├── deploy-layer.sh        # Layer deployment script
├── nodejs/                # Generated layer structure
│   └── node_modules/      # Dependencies (auto-generated)
└── serverless.yml         # Main app (references layer)
```

## 🚀 Deployment Workflow

### 1. Deploy Layer (when dependencies change)

```bash
npm run deploy:layer
```

This creates:

- `nodejs/node_modules/` with all dependencies
- Deploys layer to AWS with proper `/opt/nodejs/node_modules/` structure
- Returns Layer ARN for use in functions

### 2. Deploy Function (when code changes)

```bash
npm run deploy
```

This:

- Packages only `dist/` directory (business logic)
- References layer ARN for dependencies
- Results in minimal deployment package

## 🔧 Layer Configuration Details

### layer.yml

```yaml
layers:
  common:
    path: . # Root directory
    compatibleRuntimes:
      - nodejs20.x

package:
  patterns:
    - '!**' # Exclude everything
    - 'nodejs/**' # Include only nodejs directory
```

### Key Points:

- **Path Structure**: Must create `/opt/nodejs/node_modules/` in Lambda
- **Runtime Compatibility**: Node.js 20.x
- **Size Limit**: 250MB unzipped
- **Module Resolution**: AWS automatically adds `/opt/nodejs/node_modules` to Node.js path

## 📋 Dependencies in Layer

Current layer includes:

- **NestJS**: Core framework, common, config, GraphQL, TypeORM modules
- **Apollo Server**: GraphQL server with Express integration
- **Database**: TypeORM, PostgreSQL driver
- **Utilities**: Class validator/transformer, DataLoader, RxJS
- **AWS**: Lambda utilities, Secrets Manager client
- **Runtime**: Express server, serverless-express adapter

## 🔄 Update Process

When adding new dependencies:

1. **Update layer-package.json**

   ```bash
   # Add new dependency
   vim layer-package.json
   ```

2. **Redeploy layer**

   ```bash
   npm run deploy:layer
   # Note the new version number (e.g., version 7)
   ```

3. **Deploy function with new layer**
   ```bash
   npm run deploy
   # Function automatically uses latest layer version via CloudFormation reference
   ```

## 🚨 Troubleshooting

### Module Not Found Errors

- **Cause**: Dependency missing from layer or wrong layer structure
- **Solution**: Add to `layer-package.json` and redeploy layer

### Layer Too Large (250MB limit)

- **Cause**: Too many dependencies in layer
- **Solution**: Move dev dependencies to main package.json devDependencies

### Wrong Module Path

- **Cause**: Layer structure doesn't create `/opt/nodejs/node_modules/`
- **Solution**: Ensure `path: .` and `patterns: ['nodejs/**']` in layer.yml

## 💡 Best Practices

1. **Separate Concerns**:
   - Layer: Runtime dependencies only
   - Function: Business logic and dev dependencies

2. **Version Management**:
   - Layer versions are immutable
   - Use CloudFormation references for automatic updates
   - Keep layer size under 200MB for safety margin

3. **Dependency Strategy**:
   - Heavy/stable dependencies → Layer
   - Frequently changing dependencies → Function (if small)
   - Dev/build dependencies → devDependencies in main package.json

## 🔗 Usage in Other Projects

To use this layer in other Lambda functions:

```yaml
# serverless.yml
functions:
  myFunction:
    handler: index.handler
    layers:
      - ${cf:graphql-coffee-layer-${sls:stage}.CommonLayerArn}
```

Or with direct ARN:

```yaml
functions:
  myFunction:
    handler: index.handler
    layers:
      - arn:aws:lambda:ap-southeast-1:550484812233:layer:graphql-coffee-layer-dev:6
```
