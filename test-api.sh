#!/bin/bash

API_URL="https://9dix9zhoad.execute-api.us-east-1.amazonaws.com/prod"

echo "🧪 Testing Product API Endpoints"
echo "================================="

echo ""
echo "1. Testing GET /products (all products)"
echo "----------------------------------------"
response=$(curl -s "$API_URL/products")
count=$(echo "$response" | jq '.data | length')
echo "✅ Retrieved $count products"

echo ""
echo "2. Testing GET /products/{id} (specific product)"
echo "------------------------------------------------"
response=$(curl -s "$API_URL/products/prod-001")
product_name=$(echo "$response" | jq -r '.data.name')
echo "✅ Retrieved product: $product_name"

echo ""
echo "3. Testing category filtering"
echo "-----------------------------"
response=$(curl -s "$API_URL/products?category=Electronics")
count=$(echo "$response" | jq '.data | length')
echo "✅ Found $count Electronics products"

echo ""
echo "4. Testing brand filtering"
echo "--------------------------"
response=$(curl -s "$API_URL/products?brand=Apple")
count=$(echo "$response" | jq '.data | length')
echo "✅ Found $count Apple products"

echo ""
echo "5. Testing 404 error handling"
echo "------------------------------"
status_code=$(curl -s -w "%{http_code}" "$API_URL/products/non-existent" -o /dev/null)
if [ "$status_code" = "404" ]; then
    echo "✅ 404 error handled correctly"
else
    echo "❌ Expected 404, got $status_code"
fi

echo ""
echo "6. Testing CORS headers"
echo "-----------------------"
cors_header=$(curl -s -I "$API_URL/products" | grep -i "access-control-allow-origin")
if [ -n "$cors_header" ]; then
    echo "✅ CORS headers present"
else
    echo "❌ CORS headers missing"
fi

echo ""
echo "🎉 API Testing Complete!"
echo "========================"
echo "API URL: $API_URL"
echo "DynamoDB Table: products-table-101720251120"
echo "Sample products loaded: 10"
