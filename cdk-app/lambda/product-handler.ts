import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, ScanCommand, GetCommand } from '@aws-sdk/lib-dynamodb';

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);
const TABLE_NAME = process.env.TABLE_NAME!;

interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  description?: string;
  price?: number;
  specifications?: any;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

interface ApiResponse {
  success: boolean;
  data?: any;
  message?: string;
  error?: {
    code: string;
    message: string;
  };
  timestamp: string;
}

const createResponse = (statusCode: number, body: ApiResponse): APIGatewayProxyResult => ({
  statusCode,
  headers: {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  },
  body: JSON.stringify(body),
});

export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  const timestamp = new Date().toISOString();
  
  try {
    const { httpMethod, pathParameters, queryStringParameters } = event;
    
    if (httpMethod === 'OPTIONS') {
      return createResponse(200, { success: true, timestamp });
    }
    
    if (httpMethod === 'GET') {
      if (pathParameters?.id) {
        return await getProductById(pathParameters.id, timestamp);
      } else {
        return await getAllProducts(queryStringParameters, timestamp);
      }
    }
    
    return createResponse(405, {
      success: false,
      error: { code: 'METHOD_NOT_ALLOWED', message: 'Method not allowed' },
      timestamp,
    });
  } catch (error) {
    console.error('Error:', error);
    return createResponse(500, {
      success: false,
      error: { code: 'INTERNAL_ERROR', message: 'Internal server error' },
      timestamp,
    });
  }
};

const getProductById = async (id: string, timestamp: string): Promise<APIGatewayProxyResult> => {
  try {
    const result = await docClient.send(new GetCommand({
      TableName: TABLE_NAME,
      Key: { id },
    }));
    
    if (!result.Item) {
      return createResponse(404, {
        success: false,
        error: { code: 'NOT_FOUND', message: 'Product not found' },
        timestamp,
      });
    }
    
    return createResponse(200, {
      success: true,
      data: result.Item,
      message: 'Product retrieved successfully',
      timestamp,
    });
  } catch (error) {
    console.error('Error getting product:', error);
    return createResponse(500, {
      success: false,
      error: { code: 'DATABASE_ERROR', message: 'Failed to retrieve product' },
      timestamp,
    });
  }
};

const getAllProducts = async (queryParams: any, timestamp: string): Promise<APIGatewayProxyResult> => {
  try {
    const category = queryParams?.category;
    const brand = queryParams?.brand;
    const limit = parseInt(queryParams?.limit || '50');
    
    const scanParams: any = {
      TableName: TABLE_NAME,
      Limit: limit,
    };
    
    if (category || brand) {
      scanParams.FilterExpression = [];
      scanParams.ExpressionAttributeValues = {};
      
      if (category) {
        scanParams.FilterExpression.push('category = :category');
        scanParams.ExpressionAttributeValues[':category'] = category;
      }
      
      if (brand) {
        scanParams.FilterExpression.push('brand = :brand');
        scanParams.ExpressionAttributeValues[':brand'] = brand;
      }
      
      scanParams.FilterExpression = scanParams.FilterExpression.join(' AND ');
    }
    
    const result = await docClient.send(new ScanCommand(scanParams));
    
    return createResponse(200, {
      success: true,
      data: result.Items || [],
      message: `Retrieved ${result.Items?.length || 0} products`,
      timestamp,
    });
  } catch (error) {
    console.error('Error scanning products:', error);
    return createResponse(500, {
      success: false,
      error: { code: 'DATABASE_ERROR', message: 'Failed to retrieve products' },
      timestamp,
    });
  }
};
