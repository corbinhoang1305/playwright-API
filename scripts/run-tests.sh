#!/bin/bash

# API Testing Framework Test Runner Script

# Default values
TEST_TYPE="all"
ENVIRONMENT="dev"
PARALLEL="true"
WORKERS="4"

# Parse command line arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        -t|--type)
            TEST_TYPE="$2"
            shift 2
            ;;
        -e|--environment)
            ENVIRONMENT="$2"
            shift 2
            ;;
        -p|--parallel)
            PARALLEL="$2"
            shift 2
            ;;
        -w|--workers)
            WORKERS="$2"
            shift 2
            ;;
        -h|--help)
            echo "Usage: $0 [OPTIONS]"
            echo "Options:"
            echo "  -t, --type        Test type (all, smoke, api, regression, performance)"
            echo "  -e, --environment Environment (dev, staging, prod)"
            echo "  -p, --parallel    Run in parallel (true, false)"
            echo "  -w, --workers     Number of workers"
            echo "  -h, --help        Show this help message"
            exit 0
            ;;
        *)
            echo "Unknown option $1"
            exit 1
            ;;
    esac
done

echo "🧪 Running API Tests..."
echo "📋 Configuration:"
echo "   Test Type: $TEST_TYPE"
echo "   Environment: $ENVIRONMENT"
echo "   Parallel: $PARALLEL"
echo "   Workers: $WORKERS"
echo ""

# Set environment
export NODE_ENV=$ENVIRONMENT

# Run tests based on type
case $TEST_TYPE in
    "smoke")
        echo "🔥 Running Smoke Tests..."
        npm run test:smoke
        ;;
    "api")
        echo "🔌 Running API Tests..."
        npm run test:api
        ;;
    "regression")
        echo "🔄 Running Regression Tests..."
        npm run test:regression
        ;;
    "performance")
        echo "⚡ Running Performance Tests..."
        npm run test:performance
        ;;
    "all")
        echo "🎯 Running All Tests..."
        if [ "$PARALLEL" = "true" ]; then
            npm run test:parallel
        else
            npm test
        fi
        ;;
    *)
        echo "❌ Unknown test type: $TEST_TYPE"
        exit 1
        ;;
esac

# Check if tests passed
if [ $? -eq 0 ]; then
    echo ""
    echo "✅ All tests passed successfully!"
    echo "📊 Check reports in the reports/ directory"
else
    echo ""
    echo "❌ Some tests failed. Check the output above for details."
    exit 1
fi
