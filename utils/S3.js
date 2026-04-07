const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');

const s3Client = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? "",
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY ?? "",
    },
  });

exports.uploadFileToS3 = async (fileBuffer, fileName, contentType) => {
  try {
    console.log('fileBuffer length', fileBuffer?.length);
    const currentYear = new Date().getFullYear();
    const folderPath = `${currentYear}/`;

    const command = new PutObjectCommand({
      Bucket: process.env.AWS_BUCKET_NAME,
      Key: `${folderPath}${fileName}`,
      Body: fileBuffer,
    //   ContentEncoding: "base64",
      ContentType: contentType,
    });
    await s3Client.send(command);

    const filePath = `https://${process.env.AWS_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${folderPath}${fileName}`
    console.log("File Upload: ", filePath);
    return filePath;
  } catch (error) {
    console.log("S3 file upload error", error);
    return null;
  }
};
