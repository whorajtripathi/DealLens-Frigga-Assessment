// // cloudinaryService.js — Handles uploading images to Cloudinary
// // This is a SERVICE — it has one job: take an image buffer, upload it, return URL


import cloudinary from 'cloudinary';

const uploadImage = (imageBuffer) => {
  if (!Buffer.isBuffer(imageBuffer) || imageBuffer.length === 0) {
    throw new Error('Invalid image buffer');
  }

  cloudinary.v2.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
  });

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.v2.uploader.upload_stream(
      {
        folder: process.env.CLOUDINARY_FOLDER || 'deallens-assessment',
        resource_type: 'image',
        timeout: 30000
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        if (!result?.secure_url) {
          return reject(
            new Error('Invalid Cloudinary response')
          );
        }

        resolve(result.secure_url);
      }
    );

    uploadStream.once('error', reject);
    uploadStream.end(imageBuffer);
  });
};

export default { uploadImage };