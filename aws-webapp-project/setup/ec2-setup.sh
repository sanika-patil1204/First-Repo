#!/bin/bash
# EC2 Setup Script — Amazon Linux 2023
# Run this once after SSH-ing into your EC2 instance

echo "🚀 Setting up EC2 for AWS Notes App..."

# Update system
sudo yum update -y

# Install Node.js 18 via NVM
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
export NVM_DIR="$HOME/.nvm"
source "$NVM_DIR/nvm.sh"
nvm install 18
nvm use 18

# Install Git
sudo yum install -y git

# Install MySQL client (to run schema.sql against RDS)
sudo yum install -y mysql

# Install PM2 to keep app running after logout
npm install -g pm2

echo "✅ Setup complete!"
echo "Node version: $(node -v)"
echo "NPM version:  $(npm -v)"
echo ""
echo "Next steps:"
echo "  1. git clone your repo"
echo "  2. cd aws-webapp-project && npm install"
echo "  3. cp .env.example .env && nano .env"
echo "  4. mysql -h YOUR_RDS_ENDPOINT -u admin -p notesdb < setup/schema.sql"
echo "  5. pm2 start app/index.js --name notes-app"
