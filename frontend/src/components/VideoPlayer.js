import React, { useState, useRef, useEffect } from 'react';
import ReactPlayer from 'react-player';
import './VideoPlayer.css';

const VideoPlayer = ({ rtspUrl, overlays = [] }) => {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [muted, setMuted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(null);
  const playerRef = useRef(null);

  useEffect(() => {
    // Reset error state when URL changes
    setError(null);
  }, [rtspUrl]);

  const handlePlay = () => {
    setPlaying(true);
  };

  const handlePause = () => {
    setPlaying(false);
  };

  const handleVolumeChange = (e) => {
    setVolume(parseFloat(e.target.value));
  };

  const toggleMute = () => {
    setMuted(!muted);
  };

  const handleError = (e) => {
    console.error("Video player error:", e);
    setError("Failed to load video stream. Please check the RTSP URL and try again.");
    setPlaying(false);
  };

  const handleReady = () => {
    setLoaded(true);
    setError(null);
  };

  return (
    <div className="video-player-container">
      <div className="video-wrapper">
        {rtspUrl ? (
          <>
            <ReactPlayer
              ref={playerRef}
              url={rtspUrl}
              playing={playing}
              volume={volume}
              muted={muted}
              width="100%"
              height="100%"
              onReady={handleReady}
              onError={handleError}
              config={{
                file: {
                  forceVideo: true,
                  attributes: {
                    controlsList: 'nodownload'
                  }
                }
              }}
            />
            
            {/* Overlay container */}
            <div className="overlay-container">
              {overlays.map((overlay) => (
                <div
                  key={overlay._id}
                  className="overlay-item"
                  style={{
                    top: `${overlay.position.y}%`,
                    left: `${overlay.position.x}%`,
                    width: `${overlay.size.width}px`,
                    height: `${overlay.size.height}px`,
                  }}
                >
                  {overlay.type === 'text' ? (
                    <div 
                      className="text-overlay"
                      style={{
                        color: overlay.textColor || '#ffffff',
                        fontSize: `${overlay.fontSize || 16}px`,
                        fontWeight: overlay.fontWeight || 'normal'
                      }}
                    >
                      {overlay.content}
                    </div>
                  ) : overlay.type === 'image' ? (
                    <img 
                      src={overlay.content} 
                      alt={overlay.name} 
                      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    />
                  ) : null}
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="no-video">
            <p>Please enter an RTSP URL to start streaming</p>
          </div>
        )}
      </div>

      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      <div className="video-controls">
        <button 
          className="control-btn"
          onClick={playing ? handlePause : handlePlay}
        >
          {playing ? 'Pause' : 'Play'}
        </button>
        
        <div className="volume-control">
          <button 
            className="control-btn"
            onClick={toggleMute}
          >
            {muted ? 'Unmute' : 'Mute'}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
            className="volume-slider"
          />
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
