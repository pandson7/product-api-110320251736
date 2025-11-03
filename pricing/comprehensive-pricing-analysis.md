# Product API - Comprehensive AWS Pricing Analysis

## Executive Summary

This document provides a detailed cost analysis for the Product API serverless architecture using Amazon API Gateway, AWS Lambda, and Amazon DynamoDB. The analysis covers three usage scenarios with specific cost breakdowns and optimization recommendations.

**Key Findings:**
- **Low Usage (10K requests/month)**: $0.047/month ($0.56/year)
- **Medium Usage (100K requests/month)**: $0.475/month ($5.70/year)
- **High Usage (1M requests/month)**: $4.758/month ($57.10/year)

## Architecture Overview

The Product API consists of:
- **API Gateway REST API**: HTTP endpoint management and request routing
- **Lambda Functions**: 3 serverless functions (getProducts, getProductById, healthCheck)
- **DynamoDB Table**: NoSQL database for product data storage

## Detailed Pricing Analysis

### 1. Amazon API Gateway (REST API)

#### Unit Pricing
- **First 333 million requests**: $3.50 per million requests
- **Next 667 million requests**: $2.80 per million requests  
- **Next 19 billion requests**: $2.38 per million requests
- **Over 20 billion requests**: $1.51 per million requests

#### Cost Scenarios
| Scenario | Monthly Requests | Calculation | Monthly Cost |
|----------|------------------|-------------|--------------|
| Low Usage | 10,000 | $3.50/1M × 0.01M | $0.035 |
| Medium Usage | 100,000 | $3.50/1M × 0.1M | $0.35 |
| High Usage | 1,000,000 | $3.50/1M × 1M | $3.50 |

### 2. AWS Lambda

#### Unit Pricing
- **Requests**: $0.20 per million requests
- **Compute (Tier 1)**: $0.0000166667 per GB-second (first 6B GB-seconds)
- **Compute (Tier 2)**: $0.0000150000 per GB-second (6B-15B GB-seconds)
- **Compute (Tier 3)**: $0.0000133334 per GB-second (over 15B GB-seconds)

#### Configuration Assumptions
- **Memory**: 256MB (0.25GB) per function
- **Average Duration**: 200ms per invocation
- **Functions**: 3 functions (getProducts, getProductById, healthCheck)

#### Cost Scenarios
| Scenario | Requests/Month | GB-Seconds | Request Cost | Compute Cost | Total Cost |
|----------|----------------|------------|--------------|--------------|------------|
| Low Usage | 10,000 | 500 | $0.002 | $0.008 | $0.010 |
| Medium Usage | 100,000 | 5,000 | $0.020 | $0.083 | $0.103 |
| High Usage | 1,000,000 | 50,000 | $0.200 | $0.833 | $1.033 |

**Calculation Details:**
- GB-Seconds = (Memory in GB) × (Duration in seconds) × (Number of requests)
- Example for Medium Usage: 0.25GB × 0.2s × 100,000 = 5,000 GB-seconds

### 3. Amazon DynamoDB

#### Unit Pricing (On-Demand)
- **Read Request Units**: $0.125 per million RRUs
- **Write Request Units**: $0.625 per million WRUs
- **Storage**: $0.25 per GB-month (first 25GB free)

#### Usage Assumptions
- **Read/Write Ratio**: 80% reads, 20% writes
- **Item Size**: Average 4KB per item
- **Storage Growth**: Gradual accumulation of product data

#### Cost Scenarios
| Scenario | Read Requests | Write Requests | Storage (GB) | Read Cost | Write Cost | Storage Cost | Total Cost |
|----------|---------------|----------------|--------------|-----------|------------|--------------|------------|
| Low Usage | 8,000 | 2,000 | 0.1 | $0.001 | $0.00125 | $0.00 | $0.00225 |
| Medium Usage | 80,000 | 20,000 | 1.0 | $0.010 | $0.0125 | $0.00 | $0.0225 |
| High Usage | 800,000 | 200,000 | 10.0 | $0.100 | $0.125 | $0.00 | $0.225 |

**Note**: Storage costs are $0 due to the 25GB free tier covering all scenarios.

## Total Cost Summary

| Usage Scenario | API Gateway | Lambda | DynamoDB | **Total Monthly** | **Total Annual** |
|----------------|-------------|--------|----------|-------------------|------------------|
| **Low Usage** | $0.035 | $0.010 | $0.002 | **$0.047** | **$0.56** |
| **Medium Usage** | $0.350 | $0.103 | $0.023 | **$0.476** | **$5.71** |
| **High Usage** | $3.500 | $1.033 | $0.225 | **$4.758** | **$57.10** |

## Cost Optimization Recommendations

### Immediate Actions (Potential 30-70% Cost Reduction)

1. **Switch to HTTP API Gateway**
   - **Cost Reduction**: 70% on API Gateway costs
   - **New API Gateway Costs**: $1.00 per million requests (vs $3.50 for REST API)
   - **Impact**: Medium usage drops from $0.35 to $0.10 monthly

2. **Implement API Gateway Caching**
   - **Cache Size**: 0.5GB cache = $0.02/hour = $14.40/month
   - **Break-even**: Reduces costs if cache hit rate > 80% for high-traffic scenarios
   - **Recommendation**: Only for high-usage scenarios (>500K requests/month)

3. **Optimize Lambda Memory Allocation**
   - **Current**: 256MB for all functions
   - **Recommendation**: Profile actual memory usage and adjust per function
   - **Potential Savings**: 10-30% on Lambda compute costs

### Medium-term Optimizations

1. **DynamoDB Query Optimization**
   - Implement efficient query patterns using partition keys
   - Use Global Secondary Indexes for category/brand filtering
   - Consider DynamoDB Accelerator (DAX) for microsecond latency (adds ~$0.25/hour)

2. **Lambda Performance Tuning**
   - Minimize cold starts with connection pooling
   - Consider Provisioned Concurrency for consistent performance (adds cost)
   - Implement proper error handling to reduce retry costs

3. **Monitoring and Alerting**
   - Set up CloudWatch billing alarms
   - Monitor API Gateway throttling (10,000 req/sec default limit)
   - Track DynamoDB consumed capacity units

### Long-term Scaling Considerations

1. **Reserved Capacity Planning**
   - Consider DynamoDB Reserved Capacity for predictable workloads (up to 76% savings)
   - Evaluate Lambda Provisioned Concurrency for consistent sub-100ms response times

2. **Multi-Region Strategy**
   - Plan for data transfer costs between regions
   - Consider DynamoDB Global Tables for multi-region deployment

3. **Alternative Architectures**
   - Evaluate Amazon Aurora Serverless for complex queries
   - Consider Amazon ElastiCache for frequently accessed data

## Free Tier Benefits

### AWS Free Tier (First 12 Months)
- **Lambda**: 1M requests + 400,000 GB-seconds per month
- **DynamoDB**: 25GB storage + 25 RCU + 25 WCU per month
- **API Gateway**: No free tier for REST API

### Always Free Tier
- **DynamoDB**: 25GB storage + 25 RCU + 25 WCU per month (permanent)

**Impact**: Low and medium usage scenarios benefit significantly from free tier, especially for DynamoDB storage and Lambda compute.

## Cost Monitoring Strategy

### Key Metrics to Track
1. **API Gateway**: Request count, cache hit ratio, error rates
2. **Lambda**: Invocation count, duration, memory utilization, error rates
3. **DynamoDB**: Consumed RCU/WCU, storage size, throttling events

### Recommended Alerts
- Monthly spend > $10 (adjust based on budget)
- API Gateway requests > 500K/month
- Lambda errors > 1%
- DynamoDB throttling events

## Assumptions and Limitations

### Assumptions
- US East (N. Virginia) region pricing
- Standard request/response sizes (4KB average)
- No data transfer between regions
- No custom domain names or SSL certificates
- Development environment costs not included

### Excluded Costs
- CloudWatch logging and monitoring
- Route 53 DNS services
- SSL certificates for custom domains
- CI/CD pipeline costs
- Development and testing environments
- Data transfer costs

## Conclusion

The Product API architecture provides excellent cost efficiency for small to medium workloads, with costs starting at under $0.05/month for basic usage. The serverless nature ensures you only pay for actual usage, making it ideal for variable or unpredictable traffic patterns.

**Key Takeaways:**
1. **Cost-effective for small workloads**: Under $1/month for up to 100K requests
2. **Scalable pricing**: Linear cost scaling with usage
3. **Optimization opportunities**: HTTP API Gateway can reduce costs by 70%
4. **Free tier benefits**: Significant savings for low-usage scenarios

For production deployments, monitor actual usage patterns and implement the recommended optimizations to minimize costs while maintaining performance and reliability.

---

*Report generated on: November 3, 2025*  
*Pricing data source: AWS Pricing API*  
*Region: US East (N. Virginia)*
