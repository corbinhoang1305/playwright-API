#!/bin/bash

# API Testing Framework Report Generation Script

echo "📊 Generating Test Reports..."

# Create reports directory if it doesn't exist
mkdir -p reports/html
mkdir -p reports/json
mkdir -p reports/allure

# Generate HTML report
echo "🌐 Generating HTML report..."
npm run test:report

# Generate Allure report
echo "📈 Generating Allure report..."
npm run report

# Generate JSON report
echo "📄 Generating JSON report..."
if [ -f "test-results/results.json" ]; then
    cp test-results/results.json reports/json/
    echo "✅ JSON report generated"
else
    echo "⚠️  No JSON results found"
fi

# Generate summary
echo ""
echo "📋 Report Summary:"
echo "   HTML Report: reports/html/"
echo "   Allure Report: reports/allure/"
echo "   JSON Report: reports/json/"
echo ""

# Open reports if on macOS
if [[ "$OSTYPE" == "darwin"* ]]; then
    read -p "Would you like to open the HTML report? (y/n): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        open reports/html/index.html
    fi
fi

echo "✅ Report generation completed!"
