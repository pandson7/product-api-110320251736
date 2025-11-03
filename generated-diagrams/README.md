# Product API - AWS Architecture Diagrams

This directory contains AWS architecture diagrams for the Product API serverless application.

## Generated Diagrams

### 1. product-api-architecture.png
**Main Architecture Overview**
- Shows the complete serverless architecture
- Client → API Gateway → Lambda Functions → DynamoDB
- Displays all three Lambda functions (getProducts, getProductById, healthCheck)
- Illustrates the core AWS services and their relationships

### 2. product-api-sequence.png
**Request Flow Sequence**
- Demonstrates the step-by-step request/response flow
- Shows the interaction between Client, API Gateway, Lambda, and DynamoDB
- Numbered sequence showing data flow from HTTP request to response

### 3. product-api-infrastructure.png
**Detailed Infrastructure Components**
- CDK Stack organization with layered architecture
- API Layer: REST API Gateway with resource endpoints
- Compute Layer: Lambda functions with specifications (Node.js 18.x, 256MB, 30s timeout)
- Data Layer: DynamoDB table with partition key and billing mode
- Security Layer: IAM roles and permissions

### 4. product-api-data-flow.png
**Data Operations and Schema**
- DynamoDB operation patterns (Scan vs GetItem)
- Query filtering capabilities (category, brand)
- Product data schema with all attributes
- Relationship between API endpoints and database operations

## Architecture Highlights

- **Serverless**: No server management required
- **Scalable**: Auto-scaling Lambda functions and DynamoDB
- **Cost-effective**: Pay-per-use pricing model
- **Secure**: IAM roles with least privilege access
- **RESTful**: Standard HTTP methods and status codes

## Technical Specifications

- **Runtime**: Node.js 18.x
- **Memory**: 256MB per Lambda function
- **Timeout**: 30 seconds
- **Database**: DynamoDB with on-demand billing
- **API**: REST API with CORS enabled
- **Deployment**: AWS CDK (Infrastructure as Code)

## API Endpoints

- `GET /products` - List all products with optional filtering
- `GET /products/{id}` - Get specific product by ID
- `GET /health` - Health check endpoint

Generated on: 2025-11-03T17:40:46.190-05:00
