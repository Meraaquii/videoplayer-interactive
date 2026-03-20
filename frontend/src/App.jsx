import React, { useState, useEffect } from "react";
import UrlPage from "./Components/UrlPage/UrlPage";
import VideoPlayer from "./Components/VideoPlayer/VideoPlayer";
import "./App.css";

function App() {
  const [videoUrl, setVideoUrl] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlParam = params.get("url");
    if (urlParam) {
      setVideoUrl(urlParam);
      setIsPlaying(true);
    }
  }, []);

  const handleSetUrl = (url) => {
    setVideoUrl(url);
    setIsPlaying(true);
  };

  const handleBack = () => {
    setVideoUrl("");
    setIsPlaying(false);
    // clear the url param from browser bar
    window.history.replaceState({}, "", "/");
  };

  return (
    <div>
      {!isPlaying ? (
        <UrlPage setVideoUrl={handleSetUrl} />
      ) : (
        <div className="player-wrapper">
          {/* <button className="back-btn" onClick={handleBack}>
            <span className="back-arrow">&#8592;</span>
            <span className="back-text">Back</span>
          </button> */}
          <VideoPlayer videoUrl={videoUrl} />
        </div>
      )}
    </div>
  );
}

export default App;
