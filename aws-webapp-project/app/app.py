from flask import Flask, request, jsonify, render_template
import mysql.connector
import boto3
import os
from werkzeug.utils import secure_filename

app = Flask(__name__)

# ─── AWS CONFIG (set these as environment variables) ───────────────────────────
DB_HOST     = os.environ.get("DB_HOST", "your-rds-endpoint.amazonaws.com")
DB_USER     = os.environ.get("DB_USER", "admin")
DB_PASSWORD = os.environ.get("DB_PASSWORD", "yourpassword")
DB_NAME     = os.environ.get("DB_NAME", "webapp_db")
S3_BUCKET   = os.environ.get("S3_BUCKET", "your-s3-bucket-name")
AWS_REGION  = os.environ.get("AWS_REGION", "us-east-1")

# ─── DB CONNECTION ──────────────────────────────────────────────────────────────
def get_db():
    return mysql.connector.connect(
        host=DB_HOST, user=DB_USER,
        password=DB_PASSWORD, database=DB_NAME
    )

# ─── S3 CLIENT ──────────────────────────────────────────────────────────────────
s3 = boto3.client("s3", region_name=AWS_REGION)

# ─── ROUTES ─────────────────────────────────────────────────────────────────────
@app.route("/")
def index():
    return render_template("index.html")

@app.route("/health")
def health():
    return jsonify({"status": "ok"})

# ── Notes: Save to RDS ──────────────────────────────────────────────────────────
@app.route("/notes", methods=["GET"])
def get_notes():
    db = get_db()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM notes ORDER BY created_at DESC")
    notes = cursor.fetchall()
    db.close()
    return jsonify(notes)

@app.route("/notes", methods=["POST"])
def add_note():
    data = request.json
    db = get_db()
    cursor = db.cursor()
    cursor.execute("INSERT INTO notes (title, content) VALUES (%s, %s)",
                   (data["title"], data["content"]))
    db.commit()
    db.close()
    return jsonify({"message": "Note saved!"}), 201

# ── Files: Upload to S3 ─────────────────────────────────────────────────────────
@app.route("/upload", methods=["POST"])
def upload_file():
    file = request.files.get("file")
    if not file:
        return jsonify({"error": "No file provided"}), 400

    filename = secure_filename(file.filename)
    s3.upload_fileobj(file, S3_BUCKET, filename,
                      ExtraArgs={"ACL": "public-read"})
    url = f"https://{S3_BUCKET}.s3.{AWS_REGION}.amazonaws.com/{filename}"
    return jsonify({"message": "Uploaded!", "url": url})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
