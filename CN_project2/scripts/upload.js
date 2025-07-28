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

/* This upload uses an "eager" transformation. This means that the original video will
be stored in Cloudinary as well as any derived videos created per the eager transformation
instructions.
The transformations necessary to transcode to create the hd profile m3u8 and ts files will
take time and therefore should be run asynchronously. webhook.site  that will notify me when the derived videos are complete.

In this script we uploading a video into my cloud from the cloudinary-training cloud.
we include options to create the derived videos for hls as well as mp4.  Since the video we are uploading
is mp4 this is not really necessary but included for completeness.
*/
const options = {
  public_id: "mountain",
  resource_type: "video",
  type: "upload",
  eager: [
    { streaming_profile: "full_hd", format: "m3u8" },
    {
      format: "mp4",
      transformation: [{ quality: "auto" }],
    },
  ],
  eager_async: true,
  eager_notification_url:
    "https://webhook.site/481e3d8b-dc7d-431d-866e-5d16e8ae9927",
};

// you may want to replace the video uploaded to use your own
// this can be a local or remote file
cloudinary.uploader
  .upload(
    "https://res.cloudinary.com/cloudinary-training/video/upload/v1626130641/mountain.mov",
    options
  )
  .then((result) => console.log(JSON.stringify(result, null, 2)))
  .catch((error) => console.log.log(error));
