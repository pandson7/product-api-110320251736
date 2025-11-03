# Technical Design Document

## Architecture Overview

The Product API is a serverless REST API built on AWS using API Gateway, Lambda functions, and DynamoDB. The system follows a microservices architecture pattern with clear separation of concerns between API handling, business logic, and data persistence.

## System Components

### API Gateway
- **Purpose**: HTTP endpoint management and request routing
- **Configuration**: REST API with CORS enabled
- **Authentication**: None (prototype system)
- **Rate Limiting**: Default AWS limits

### Lambda Functions
- **Runtime**: Node.js 18.x
- **Functions**:
  - `getProducts`: Handles GET /products with optional query parameters
  - `getProductById`: Handles GET /products/{id}
  - `healthCheck`: Handles GET /health
- **Memory**: 256MB
- **Timeout**: 30 seconds

### DynamoDB Table
- **Table Name**: ProductsTable
- **Partition Key**: product_id (String)
- **Billing Mode**: On-demand
- **Attributes**: Flexible JSON schema supporting:
  - product_id (required)
  - name (required)
  - category (required)
  - brand (required)
  - description (optional)
  - price (optional)
  - specifications (optional object)
  - tags (optional array)

## Data Model

### Product Schema
```json
{
  "product_id": "string",
  "name": "string",
  "category": "string",
  "brand": "string",
  "description": "string",
  "price": "number",
  "specifications": {
    "weight": "string",
    "dimensions": "string",
    "color": "string"
  },
  "tags": ["string"],
  "created_at": "ISO8601 timestamp",
  "updated_at": "ISO8601 timestamp"
}
```

## API Endpoints

### GET /products
- **Purpose**: Retrieve all products with optional filtering
- **Query Parameters**:
  - `category`: Filter by product category
  - `brand`: Filter by product brand
  - `limit`: Number of items per page (default: 20)
  - `lastKey`: Pagination token
- **Response**: Array of product objects with pagination metadata

### GET /products/{id}
- **Purpose**: Retrieve specific product by ID
- **Path Parameters**: `id` - Product identifier
- **Response**: Single product object or 404 error

### GET /health
- **Purpose**: API health check
- **Response**: Service status and timestamp

## Sequence Diagrams

### Get Products Flow
```
Client -> API Gateway -> Lambda (getProducts) -> DynamoDB -> Lambda -> API Gateway -> Client
```

### Get Product by ID Flow
```
Client -> API Gateway -> Lambda (getProductById) -> DynamoDB -> Lambda -> API Gateway -> Client
```

## Infrastructure as Code

### CDK Stack Components
- **API Gateway**: REST API with resource definitions
- **Lambda Functions**: Individual functions with IAM roles
- **DynamoDB Table**: Table with appropriate indexes
- **IAM Roles**: Least privilege access for Lambda functions

### Deployment Strategy
- Single CDK stack deployment
- Environment-specific configuration
- No CI/CD pipeline (simple deployment)

## Sample Data Structure

The system will include 10 sample products covering various categories:
- Electronics (smartphones, laptops)
- Clothing (shirts, shoes)
- Home & Garden (furniture, tools)
- Books (fiction, technical)
- Sports (equipment, apparel)

## Error Handling

### HTTP Status Codes
- 200: Successful retrieval
- 404: Product not found
- 400: Invalid request parameters
- 500: Internal server error

### Error Response Format
```json
{
  "error": "string",
  "message": "string",
  "timestamp": "ISO8601"
}
```

## Performance Considerations

- DynamoDB on-demand billing for variable workloads
- Lambda cold start optimization through minimal dependencies
- Efficient query patterns using partition keys
- Pagination for large result sets

## Security Considerations

- No authentication required (prototype)
- CORS configuration for web clients
- Input validation and sanitization
- AWS IAM roles with minimal permissions
