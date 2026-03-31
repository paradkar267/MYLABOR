const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

const cloudName = process.env.CLOUD_NAME || process.env.CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUD_API_KEY || process.env.CLOUDINARY_KEY;
const apiSecret = process.env.CLOUD_API_SECRET || process.env.CLOUDINARY_SECRET;

if (!cloudName || !apiKey || !apiSecret) {
  console.warn(
    'Cloudinary env vars missing. Set CLOUD_NAME, CLOUD_API_KEY, and CLOUD_API_SECRET in .env to enable uploads.'
  );
}

cloudinary.config({
  cloud_name: cloudName,
  api_key: apiKey,
  api_secret: apiSecret,
});

const laborerImageStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'my-labour/laborers',
    allowed_formats: ['jpeg', 'jpg', 'png'],
    transformation: [{ width: 600, height: 600, crop: 'limit' }],
  },
});

module.exports = { cloudinary, laborerImageStorage };

