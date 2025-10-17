# Product API Architecture Diagrams

This directory contains AWS architecture diagrams for the Product API solution, generated based on the design specifications in `/specs/design.md`.

## Generated Diagrams

### 1. Product API Architecture (`product-api-architecture.png`)
- **Purpose**: High-level overview of the serverless architecture
- **Components**: 
  - Client/User
  - API Gateway (HTTP endpoints)
  - Lambda Function (Product Handler)
  - DynamoDB Table (Products storage)
- **Flow**: Shows the basic request/response flow for GET /products and GET /products/{id} endpoints

### 2. Product API Detailed Architecture (`product-api-detailed-architecture.png`)
- **Purpose**: Comprehensive view including security and monitoring
- **Components**:
  - API Layer: API Gateway with HTTPS
  - Security: IAM Roles for Lambda execution
  - Compute: Lambda function with Node.js runtime
  - Data: DynamoDB table with on-demand billing
  - Monitoring: CloudWatch metrics and logs
- **Flow**: Shows detailed interactions including security roles and monitoring data flows

### 3. Product API Deployment Architecture (`product-api-deployment-architecture.png`)
- **Purpose**: Infrastructure as Code deployment process
- **Components**:
  - Development environment with CDK code
  - AWS CLI for deployment
  - CloudFormation stack management
  - Deployed AWS resources
- **Flow**: Shows the CDK deployment process and resource creation

## Architecture Highlights

- **Serverless Design**: Fully serverless using API Gateway, Lambda, and DynamoDB
- **Security**: IAM roles with least privilege access
- **Monitoring**: Integrated CloudWatch metrics and logging
- **Infrastructure as Code**: AWS CDK for reproducible deployments
- **Scalability**: On-demand DynamoDB scaling and Lambda auto-scaling
- **Cost Optimization**: Pay-per-use pricing model

## API Endpoints Covered

- `GET /products` - Retrieve all products with optional filtering
- `GET /products/{id}` - Retrieve a specific product by ID

## Data Model

The DynamoDB table stores products with the following key attributes:
- `id` (Partition Key): Unique product identifier
- `name`, `category`, `brand`: Core product information
- `description`, `price`, `specifications`: Optional details
- `tags`: Array for categorization
- `createdAt`, `updatedAt`: Timestamps

Generated on: 2025-10-17T11:23:14.408-04:00
