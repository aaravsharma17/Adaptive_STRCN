import dotenv from 'dotenv';
dotenv.config();

import pkg from 'terminal-kit';
const { terminal: term } = pkg;

// Use dynamic import for cloudinary (since it's CommonJS)
import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary using the URL from the .env file
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_URL.split('@')[1], // Extract cloud name from the URL
  api_key: process.env.CLOUDINARY_URL.split('://')[1].split(':')[0], // Extract API key
  api_secret: process.env.CLOUDINARY_URL.split(':')[2].split('@')[0] // Extract API secret
});

const listFullHDProfile = async () => {
  try {
    const result = await cloudinary.api.get_streaming_profile('full_hd');
    term.slowTyping(JSON.stringify(result, null, 2) + '\n', { delay: 15 });
  } catch (err) {
    console.error('Error fetching streaming profile:', err);
  }
};

listFullHDProfile();
