#!/bin/bash
set -e
export AWS_PROFILE=individual

echo "Building layer dependencies..."
rm -rf nodejs
mkdir -p nodejs
cp layer-package.json nodejs/package.json
cd nodejs && npm install --production --omit=dev
rm package.json package-lock.json  # Remove these, only need node_modules
cd ..

echo "Deploying Lambda Layer..."
serverless deploy --config layer.yml --stage ${STAGE:-dev}

echo "Getting Layer ARN..."
serverless info --config layer.yml --stage ${STAGE:-dev} --verbose | grep "CommonLayerArn"

echo "Layer deployed successfully! Keeping nodejs folder for reference."