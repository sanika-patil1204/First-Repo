#!/bin/bash
# ──────────────────────────────────────────────────────────────────────────────
# EC2 Setup Script — run this on your Amazon Linux 2 / Ubuntu EC2 instance
# ──────────────────────────────────────────────────────────────────────────────

set -e

echo "🔧 Updating packages..."
sudo apt-get update -y && sudo apt-get upgrade -y    # Ubuntu
# sudo yum update -y                                 # Amazon Linux 2

echo "🐍 Installing Python & pip..."
sudo apt-get install -y python3 python3-pip git

echo "📦 Cloning your repository..."
git clone https://github.com/YOUR_USERNAME/aws-webapp-project.git
cd aws-webapp-project/app

echo "📚 Installing Python dependencies..."
pip3 install -r requirements.txt

echo "🔑 Set your environment variables (edit these!):"
export DB_HOST="your-rds-endpoint.amazonaws.com"
export DB_USER="admin"
export DB_PASSWORD="yourpassword"
export DB_NAME="webapp_db"
export S3_BUCKET="your-s3-bucket-name"
export AWS_REGION="us-east-1"

echo "🚀 Starting the app with Gunicorn..."
gunicorn -w 2 -b 0.0.0.0:5000 app:app

echo "✅ App is running on port 5000!"
