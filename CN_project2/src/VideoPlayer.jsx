import { useEffect } from "react";
import cloudinary from 'cloudinary-video-player';

const VideoPlayer = (props) => {
  useEffect(() => {
    setTimeout(() => {
      const options = {
        cloudName: props.params.cloudName,  // Make sure to pass the cloudName here
        sourceTypes: ["hls", "mp4"],
        muted: true,
        controls: true,
        width: 500,
        sourceTransformation: {
          hls: [{ streaming_profile: "full_hd" }],
          mp4: [{ quality: "auto" }],
        },
        playbackRates: [0.5, 1, 1.5, 2],
      };

      const videoPlayer = cloudinary.videoPlayer("cld-video-player", options);
      videoPlayer.source(props.params.publicId);
    }, 1000); // Add some delay to ensure the video player script loads
  }, [props.params]);

  return <video id="cld-video-player" />;
};

export default VideoPlayer;
