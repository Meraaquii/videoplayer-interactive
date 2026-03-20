import React, { useState } from "react";
import "./UrlPage.css";

function UrlPage({ setVideoUrl }) {
  const [url, setUrl] = useState("");

  const handleSubmit = () => {
    if (!url.trim()) return;
    setVideoUrl(url);
  };

  return (
    <div className="video-wrapper">
      <div className="video-controls">
        <span>URL:</span>

        <input
          type="text"
          placeholder="Enter video URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <button onClick={handleSubmit}>Submit</button>
      </div>
    </div>
  );
}

export default UrlPage;
