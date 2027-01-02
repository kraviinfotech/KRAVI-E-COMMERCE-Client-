const express = require('express');
const multer = require('multer');
const { uploadImageBuffer } = require('../services/upload.service');

const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

router.post('/image', upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Image file is required' });
    }
    const data = await uploadImageBuffer(req.file.buffer);
    res.status(201).json({ success: true, data });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
