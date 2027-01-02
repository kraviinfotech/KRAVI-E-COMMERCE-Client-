const cloudinary = require('../../config/cloudinary');

function isConfigured() {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET,
  );
}

async function uploadImage(buffer, folder = 'cartnova/products') {
  if (!isConfigured()) {
    const err = new Error('Cloudinary is not configured in backend environment');
    err.status = 503;
    throw err;
  }

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({ folder }, (error, result) => {
      if (error) return reject(error);
      resolve({
        url: result.secure_url,
        publicId: result.public_id,
      });
    });
    stream.end(buffer);
  });
}

async function deleteImage(publicId) {
  if (!isConfigured() || !publicId) return { skipped: true };
  return cloudinary.uploader.destroy(publicId);
}

module.exports = {
  isConfigured,
  uploadImage,
  deleteImage,
};
