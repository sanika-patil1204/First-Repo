-- Run this on your RDS MySQL instance to set up the database

CREATE DATABASE IF NOT EXISTS webapp_db;
USE webapp_db;

CREATE TABLE IF NOT EXISTS notes (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    title      VARCHAR(255) NOT NULL,
    content    TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample data (optional)
INSERT INTO notes (title, content) VALUES
  ('Welcome!', 'This note is stored in Amazon RDS MySQL.'),
  ('S3 Uploads', 'Use the upload section to store files in S3.');
