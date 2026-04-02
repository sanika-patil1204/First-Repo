# ☁️ AWS Web App — EC2 + RDS + S3

A beginner-friendly full-stack web application deployed on AWS using:

- **EC2** → Hosts the Python/Flask web server  
- **RDS (MySQL)** → Stores notes in a relational database  
- **S3** → Stores uploaded files

---

## 🏗️ Architecture

```
Browser
  │
  ▼
EC2 Instance (Flask App)
  ├── GET/POST /notes  ──► RDS MySQL Database
  └── POST /upload     ──► S3 Bucket
```

---

## 📁 Project Structure

```
aws-webapp-project/
├── app/
│   ├── app.py               # Flask app (main server)
│   ├── requirements.txt     # Python dependencies
│   └── templates/
│       └── index.html       # Frontend UI
├── infrastructure/
│   └── schema.sql           # RDS MySQL setup script
├── scripts/
│   └── setup_ec2.sh         # EC2 setup script
├── .github/
│   └── workflows/
│       └── deploy.yml       # GitHub Actions CI/CD
├── .env.example             # Environment variable template
└── README.md
```

---

## 🚀 Step-by-Step Setup (Beginner Guide)

### Step 1 — Create an S3 Bucket
1. Go to **AWS Console → S3 → Create bucket**
2. Give it a unique name (e.g., `my-webapp-files-123`)
3. Uncheck "Block all public access" (for demo)
4. Note the bucket name

### Step 2 — Create an RDS MySQL Database
1. Go to **AWS Console → RDS → Create database**
2. Choose **MySQL**, Free tier, set username/password
3. Enable **Public access** (dev only)
4. Run the schema after creation:
```bash
mysql -h your-rds-endpoint.amazonaws.com -u admin -p < infrastructure/schema.sql
```

### Step 3 — Launch an EC2 Instance
1. Go to **AWS Console → EC2 → Launch instance**
2. Choose **Ubuntu 22.04**, `t2.micro` (Free tier)
3. Create a key pair, download `.pem` file
4. Open ports **22** (SSH) and **5000** (App) in Security Group

### Step 4 — Deploy on EC2
```bash
ssh -i your-key.pem ubuntu@your-ec2-public-ip
git clone https://github.com/YOUR_USERNAME/aws-webapp-project.git
cd aws-webapp-project
bash scripts/setup_ec2.sh
```

### Step 5 — Set Environment Variables
```bash
export DB_HOST="your-rds-endpoint.amazonaws.com"
export DB_USER="admin"
export DB_PASSWORD="yourpassword"
export DB_NAME="webapp_db"
export S3_BUCKET="your-s3-bucket-name"
export AWS_REGION="us-east-1"
```

### Step 6 — Open the App
```
http://your-ec2-public-ip:5000
```

---

## 🔐 GitHub Secrets for CI/CD

Go to **GitHub → Settings → Secrets → Actions** and add:

| Secret Name   | Value                        |
|---------------|------------------------------|
| `EC2_HOST`    | Your EC2 public IP           |
| `EC2_SSH_KEY` | Contents of your `.pem` file |

---

## 📌 AWS Free Tier Usage

| Service | Purpose        | Free Tier     |
|---------|----------------|---------------|
| EC2     | Web server     | ✅ 750 hrs/mo |
| RDS     | MySQL database | ✅ 750 hrs/mo |
| S3      | File storage   | ✅ 5 GB       |

---

## 📝 License
MIT — free to use and modify.
