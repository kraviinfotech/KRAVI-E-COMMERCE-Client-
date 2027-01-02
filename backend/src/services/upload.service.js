const { uploadImage, deleteImage } = require('../integrations/cloudinary/cloudinary.service');

module.exports = {
  uploadImageBuffer: uploadImage,
  deleteImage,
};
