import React, { useRef, useEffect } from "react";
import "./VideoPlayer.css";

function VideoPlayer({ videoUrl }) {
  const containerRef = useRef(null);

  const getYouTubeId = (url) => {
    const regExp =
      /(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = url.match(regExp);
    return match ? match[1] : null;
  };

  useEffect(() => {
    if (videoUrl && containerRef.current) {
      containerRef.current.requestFullscreen().catch((err) => {
        console.warn("Fullscreen failed:", err);
      });
    }
  }, [videoUrl]);

  if (!videoUrl) return null;

  const youtubeId = getYouTubeId(videoUrl);

  return (
    <div className="player-container" ref={containerRef}>
      {youtubeId ? (
        <iframe
          className="video-player"
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <video key={videoUrl} className="video-player" controls autoPlay>
          <source src={videoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      )}
    </div>
  );
}

export default VideoPlayer;
