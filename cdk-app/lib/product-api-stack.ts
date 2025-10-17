import * as cdk from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';
import * as path from 'path';

export class ProductApiStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const suffix = '101720251120';
    
    // DynamoDB Table
    const productsTable = new dynamodb.Table(this, `ProductsTable-${suffix}`, {
      tableName: `products-table-${suffix}`,
      partitionKey: { name: 'id', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      encryption: dynamodb.TableEncryption.AWS_MANAGED,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // Lambda Function
    const productHandler = new lambda.Function(this, `ProductHandler-${suffix}`, {
      functionName: `product-handler-${suffix}`,
      runtime: lambda.Runtime.NODEJS_18_X,
      handler: 'product-handler.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '../lambda')),
      environment: {
        TABLE_NAME: productsTable.tableName,
      },
      timeout: cdk.Duration.seconds(30),
      memorySize: 256,
    });

    // Grant Lambda permissions to access DynamoDB
    productsTable.grantReadData(productHandler);

    // API Gateway
    const api = new apigateway.RestApi(this, `ProductApi-${suffix}`, {
      restApiName: `product-api-${suffix}`,
      description: 'Product API for accessing product specifications',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ['Content-Type', 'X-Amz-Date', 'Authorization', 'X-Api-Key'],
      },
    });

    // Lambda Integration
    const lambdaIntegration = new apigateway.LambdaIntegration(productHandler, {
      requestTemplates: { 'application/json': '{ "statusCode": "200" }' },
    });

    // API Resources and Methods
    const products = api.root.addResource('products');
    products.addMethod('GET', lambdaIntegration);

    const productById = products.addResource('{id}');
    productById.addMethod('GET', lambdaIntegration);

    // Outputs
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: 'Product API URL',
    });

    new cdk.CfnOutput(this, 'TableName', {
      value: productsTable.tableName,
      description: 'DynamoDB Table Name',
    });
  }
}
