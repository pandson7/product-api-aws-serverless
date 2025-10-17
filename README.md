# Product API AWS Solution

## Overview

A complete serverless AWS solution for accessing product specifications through a RESTful API. The system uses API Gateway, Lambda functions, and DynamoDB to provide flexible JSON-based product data storage and retrieval.

## Architecture

- **API Gateway**: RESTful API endpoints with CORS support
- **AWS Lambda**: Node.js function handling all API requests
- **DynamoDB**: NoSQL database with flexible JSON schema
- **CDK**: Infrastructure as Code for deployment

## Deployed Resources

- **API URL**: https://9dix9zhoad.execute-api.us-east-1.amazonaws.com/prod/
- **DynamoDB Table**: products-table-101720251120
- **Lambda Function**: product-handler-101720251120
- **CDK Stack**: ProductApiStack-101720251120

## API Endpoints

### GET /products
Retrieve all products with optional filtering.

**Query Parameters:**
- `category`: Filter by product category (e.g., "Electronics", "Clothing")
- `brand`: Filter by brand name (e.g., "Apple", "Nike")
- `limit`: Maximum number of results (default: 50)

**Example Requests:**
```bash
# Get all products
curl "https://9dix9zhoad.execute-api.us-east-1.amazonaws.com/prod/products"

# Filter by category
curl "https://9dix9zhoad.execute-api.us-east-1.amazonaws.com/prod/products?category=Electronics"

# Filter by brand
curl "https://9dix9zhoad.execute-api.us-east-1.amazonaws.com/prod/products?brand=Apple"
```

### GET /products/{id}
Retrieve a specific product by ID.

**Example Request:**
```bash
curl "https://9dix9zhoad.execute-api.us-east-1.amazonaws.com/prod/products/prod-001"
```

## Response Format

### Success Response
```json
{
  "success": true,
  "data": {...},
  "message": "Product retrieved successfully",
  "timestamp": "2025-10-17T15:29:29.446Z"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Product not found"
  },
  "timestamp": "2025-10-17T15:29:29.446Z"
}
```

## Product Schema

```json
{
  "id": "string (required)",
  "name": "string (required)",
  "category": "string (required)",
  "brand": "string (required)",
  "description": "string (optional)",
  "price": "number (optional)",
  "specifications": "object (optional)",
  "tags": "array (optional)",
  "createdAt": "string (ISO timestamp)",
  "updatedAt": "string (ISO timestamp)"
}
```

## Sample Data

The system includes 10 sample products across various categories:

- **Electronics**: MacBook Pro, iPhone 15 Pro, Samsung Galaxy S24 Ultra, Sony WH-1000XM5
- **Sports & Outdoors**: Nike Air Max 270, Adidas Ultraboost 22
- **Clothing**: Levi's 501 Original Jeans
- **Home & Garden**: KitchenAid Stand Mixer, Dyson V15 Detect
- **Books**: The Great Gatsby

## Testing

Run the included test script to validate all functionality:

```bash
./test-api.sh
```

## Project Structure

```
product-api-101720251120/
├── cdk-app/                    # CDK Infrastructure
│   ├── lib/
│   │   └── product-api-stack.ts
│   ├── lambda/
│   │   └── product-handler.ts
│   └── bin/
│       └── cdk-app.ts
├── scripts/
│   └── populate-sample-data.ts # Sample data population
├── specs/                      # Requirements and design docs
├── test-api.sh                 # API validation script
└── README.md
```

## Deployment

The solution is deployed using AWS CDK:

```bash
cd cdk-app
npm install
npm run build
npx cdk deploy --require-approval never
```

## Features Implemented

✅ **Flexible JSON Schema**: DynamoDB supports varying product attributes  
✅ **RESTful API**: GET endpoints for all products and individual products  
✅ **Filtering**: Query by category and brand  
✅ **Error Handling**: Proper HTTP status codes and error messages  
✅ **CORS Support**: Cross-origin requests enabled  
✅ **Sample Data**: 10 diverse products pre-populated  
✅ **Security**: IAM roles with least privilege access  
✅ **Performance**: DynamoDB provisioned billing mode  
✅ **Monitoring**: CloudWatch logging enabled  

## Validation Results

- ✅ Retrieved 10 products from GET /products
- ✅ Retrieved specific product by ID
- ✅ Category filtering works (4 Electronics products)
- ✅ Brand filtering works (2 Apple products)
- ✅ 404 error handling for non-existent products
- ✅ CORS headers present in responses

## Cost Optimization

- DynamoDB: Provisioned billing mode (5 RCU/5 WCU)
- Lambda: 256MB memory, 30-second timeout
- API Gateway: Pay-per-request pricing
- CloudWatch: Standard logging retention

## Security Features

- DynamoDB encryption at rest
- IAM roles with minimal required permissions
- Input sanitization in Lambda functions
- No hardcoded credentials
- Private S3 bucket access (if applicable)

The solution successfully meets all requirements and provides a production-ready Product API with comprehensive testing and documentation.
