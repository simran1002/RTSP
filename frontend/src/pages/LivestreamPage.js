import React, { useState, useEffect } from 'react';
import axios from 'axios';
import VideoPlayer from '../components/VideoPlayer';
import './LivestreamPage.css';

const LivestreamPage = () => {
  const [rtspUrl, setRtspUrl] = useState('');
  const [savedUrl, setSavedUrl] = useState('');
  const [overlays, setOverlays] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch overlays from the backend
  useEffect(() => {
    const fetchOverlays = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:5000/api/overlays');
        setOverlays(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching overlays:', err);
        setError('Failed to load overlays. Please try again later.');
        setLoading(false);
      }
    };

    fetchOverlays();
  }, []);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setSavedUrl(rtspUrl);
  };

  return (
    <div className="livestream-page">
      <h2>Livestream Viewer</h2>
      
      <div className="rtsp-form-container">
        <form onSubmit={handleSubmit} className="rtsp-form">
          <div className="form-group">
            <label htmlFor="rtspUrl">RTSP URL:</label>
            <div className="input-group">
              <input
                type="text"
                id="rtspUrl"
                value={rtspUrl}
                onChange={(e) => setRtspUrl(e.target.value)}
                placeholder="rtsp://example.com/stream"
                className="form-control"
                required
              />
              <button type="submit" className="btn btn-primary">
                Load Stream
              </button>
            </div>
            <small className="form-text">
              Enter an RTSP URL to start streaming (e.g., rtsp://demo.rtsp.stream/movie)
            </small>
          </div>
        </form>
      </div>

      <div className="video-container">
        <VideoPlayer rtspUrl={savedUrl} overlays={overlays} />
      </div>

      {loading && <div className="loading">Loading overlays...</div>}
      {error && <div className="error-message">{error}</div>}

      <div className="info-section">
        <h3>About RTSP Streaming</h3>
        <p>
          Real Time Streaming Protocol (RTSP) is a network control protocol designed for use in entertainment and communications systems to control streaming media servers.
        </p>
        <p>
          For testing purposes, you can use public RTSP streams like:
        </p>
        <ul>
          <li>rtsp://demo.rtsp.stream/movie</li>
          <li>rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4</li>
        </ul>
        <p>
          <strong>Note:</strong> Some browsers may have limitations with RTSP playback. For best results, ensure your RTSP stream is properly configured and accessible.
        </p>
      </div>
    </div>
  );
};

export default LivestreamPage;
