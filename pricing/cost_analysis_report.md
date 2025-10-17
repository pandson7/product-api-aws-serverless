# Product API Solution Cost Analysis Estimate Report

## Service Overview

Product API Solution is a fully managed, serverless service that allows you to This project uses multiple AWS services.. This service follows a pay-as-you-go pricing model, making it cost-effective for various workloads.

## Pricing Model

This cost analysis estimate is based on the following pricing model:
- **ON DEMAND** pricing (pay-as-you-go) unless otherwise specified
- Standard service configurations without reserved capacity or savings plans
- No caching or optimization techniques applied

## Assumptions

- Standard ON DEMAND pricing model for all services
- US East (N. Virginia) region deployment
- Moderate usage patterns for a typical product catalog API
- No caching or optimization applied initially
- Standard security and monitoring configurations

## Limitations and Exclusions

- Data transfer costs between regions
- CloudWatch detailed monitoring costs
- Development and maintenance costs
- SSL certificate costs (using AWS Certificate Manager free tier)
- Route 53 DNS costs if custom domain is used

## Cost Breakdown

### Unit Pricing Details

| Service | Resource Type | Unit | Price | Free Tier |
|---------|--------------|------|-------|------------|
| Amazon API Gateway | Rest Api Requests | million requests (first 333 million) | $3.50 | No free tier for API Gateway REST API |
| AWS Lambda | Requests | 1,000,000 requests | $0.20 | First 12 months: 1M requests/month and 400,000 GB-seconds/month free |
| AWS Lambda | Compute | GB-second | $0.0000166667 | First 12 months: 1M requests/month and 400,000 GB-seconds/month free |
| Amazon DynamoDB | Read Requests | million read request read requests | $0.125 | First 12 months: 25 GB storage, 25 WCU, 25 RCU free |
| Amazon DynamoDB | Write Requests | million write request write requests | $0.625 | First 12 months: 25 GB storage, 25 WCU, 25 RCU free |
| Amazon DynamoDB | Storage | GB-month (beyond 25 GB free tier) | $0.25 | First 12 months: 25 GB storage, 25 WCU, 25 RCU free |

### Cost Calculation

| Service | Usage | Calculation | Monthly Cost |
|---------|-------|-------------|-------------|
| Amazon API Gateway | 10,000 REST API requests per month with standard features (Requests: 10,000 requests per month) | $3.50/1M × 0.01M requests = $0.035 | $0.035 |
| AWS Lambda | 10,000 invocations per month, 512 MB memory, 200ms average duration (Requests: 10,000 requests, Compute: 10,000 × 0.2s × 0.5GB = 1,000 GB-seconds) | $0.20/1M × 0.01M requests + $0.0000166667 × 1,000 GB-seconds = $0.002 + $0.017 = $0.019 (within free tier for first 12 months) | $0.21 |
| Amazon DynamoDB | On-demand billing: 5,000 read requests, 2,000 write requests per month, 1 GB storage (Read Requests: 5,000 read request units, Write Requests: 2,000 write request units, Storage: 1 GB-month) | $0.125/1M × 0.005M reads + $0.625/1M × 0.002M writes + $0.00 storage (within free tier) = $0.000625 + $0.00125 + $0.00 = $0.001875 (within free tier for first 12 months) | $1.88 |
| **Total** | **All services** | **Sum of all calculations** | **$2.12/month** |

### Free Tier

Free tier information by service:
- **Amazon API Gateway**: No free tier for API Gateway REST API
- **AWS Lambda**: First 12 months: 1M requests/month and 400,000 GB-seconds/month free
- **Amazon DynamoDB**: First 12 months: 25 GB storage, 25 WCU, 25 RCU free

## Cost Scaling with Usage

The following table illustrates how cost estimates scale with different usage levels:

| Service | Low Usage | Medium Usage | High Usage |
|---------|-----------|--------------|------------|
| Amazon API Gateway | $0/month | $0/month | $0/month |
| AWS Lambda | $0/month | $0/month | $0/month |
| Amazon DynamoDB | $0/month | $1/month | $3/month |

### Key Cost Factors

- **Amazon API Gateway**: 10,000 REST API requests per month with standard features
- **AWS Lambda**: 10,000 invocations per month, 512 MB memory, 200ms average duration
- **Amazon DynamoDB**: On-demand billing: 5,000 read requests, 2,000 write requests per month, 1 GB storage

## Projected Costs Over Time

The following projections show estimated monthly costs over a 12-month period based on different growth patterns:

Base monthly cost calculation:

| Service | Monthly Cost |
|---------|-------------|
| Amazon API Gateway | $0.04 |
| AWS Lambda | $0.21 |
| Amazon DynamoDB | $1.88 |
| **Total Monthly Cost** | **$2** |

| Growth Pattern | Month 1 | Month 3 | Month 6 | Month 12 |
|---------------|---------|---------|---------|----------|
| Steady | $2/mo | $2/mo | $2/mo | $2/mo |
| Moderate | $2/mo | $2/mo | $2/mo | $3/mo |
| Rapid | $2/mo | $2/mo | $3/mo | $6/mo |

* Steady: No monthly growth (1.0x)
* Moderate: 5% monthly growth (1.05x)
* Rapid: 10% monthly growth (1.1x)

## Detailed Cost Analysis

### Pricing Model

ON DEMAND


### Exclusions

- Data transfer costs between regions
- CloudWatch detailed monitoring costs
- Development and maintenance costs
- SSL certificate costs (using AWS Certificate Manager free tier)
- Route 53 DNS costs if custom domain is used

### Recommendations

#### Immediate Actions

- Start with on-demand billing for DynamoDB to optimize costs during development
- Monitor API Gateway request patterns to identify optimization opportunities
- Use Lambda's ARM-based Graviton2 processors for 20% better price performance
- Implement API response caching to reduce Lambda invocations
#### Best Practices

- Set up CloudWatch alarms for cost monitoring and usage spikes
- Consider provisioned capacity for DynamoDB if usage becomes predictable
- Implement proper error handling to avoid unnecessary retries and costs
- Use AWS Cost Explorer to track spending patterns over time
- Consider API Gateway HTTP APIs instead of REST APIs for lower costs if WebSocket features aren't needed



## Cost Optimization Recommendations

### Immediate Actions

- Start with on-demand billing for DynamoDB to optimize costs during development
- Monitor API Gateway request patterns to identify optimization opportunities
- Use Lambda's ARM-based Graviton2 processors for 20% better price performance

### Best Practices

- Set up CloudWatch alarms for cost monitoring and usage spikes
- Consider provisioned capacity for DynamoDB if usage becomes predictable
- Implement proper error handling to avoid unnecessary retries and costs

## Conclusion

By following the recommendations in this report, you can optimize your Product API Solution costs while maintaining performance and reliability. Regular monitoring and adjustment of your usage patterns will help ensure cost efficiency as your workload evolves.
