const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");
const { v4: uuidv4 } = require("uuid");
const path = require("path");

const s3 = new S3Client({ region: process.env.AWS_REGION });

/**
 * Uploads a file buffer to S3
 * @param {Buffer} fileBuffer - File data
 * @param {string} originalName - Original filename
 * @param {string} mimeType - File MIME type
 * @returns {string} Public URL of the uploaded file
 */
async function uploadToS3(fileBuffer, originalName, mimeType) {
  const ext = path.extname(originalName);
  const key = `notes-images/${uuidv4()}${ext}`;

  const command = new PutObjectCommand({
    Bucket: process.env.S3_BUCKET_NAME,
    Key: key,
    Body: fileBuffer,
    ContentType: mimeType,
  });

  await s3.send(command);

  const url = `https://${process.env.S3_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;
  return url;
}

module.exports = { uploadToS3 };
