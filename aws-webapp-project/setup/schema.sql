-- AWS Notes App — Database Schema
-- Run this on your RDS MySQL instance

CREATE DATABASE IF NOT EXISTS notesdb;
USE notesdb;

CREATE TABLE IF NOT EXISTS notes (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  title       VARCHAR(255)  NOT NULL,
  content     TEXT          NOT NULL,
  image_url   VARCHAR(500)  DEFAULT NULL,
  created_at  DATETIME      DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME      DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Sample data to get started
INSERT INTO notes (title, content) VALUES
  ('Welcome to AWS Notes!', 'This note is stored in Amazon RDS (MySQL). Edit or delete it anytime.'),
  ('S3 Image Upload', 'Try uploading an image to this note — it will be stored in your S3 bucket!');
