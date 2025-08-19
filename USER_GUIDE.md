# LiveSitter User Guide

This guide will help you set up and use the LiveSitter application for viewing RTSP livestreams and managing custom overlays.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Viewing Livestreams](#viewing-livestreams)
3. [Managing Overlays](#managing-overlays)
4. [Troubleshooting](#troubleshooting)

## Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or later)
- npm (v6 or later)
- Python (v3.6 or later)
- MongoDB (v4.4 or later)

### Installation

#### Backend Setup

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Create a virtual environment:
   ```
   python -m venv venv
   ```

3. Activate the virtual environment:
   - Windows: `venv\Scripts\activate`
   - Mac/Linux: `source venv/bin/activate`

4. Install dependencies:
   ```
   pip install -r requirements.txt
   ```

5. Configure MongoDB:
   - Make sure MongoDB is running on your system
   - The default connection string is `mongodb://localhost:27017/`
   - You can modify the connection string in the `.env` file if needed

6. Start the Flask server:
   ```
   python app.py
   ```
   The backend server will start running at `http://localhost:5000`.

#### Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the React development server:
   ```
   npm start
   ```
   The frontend application will start running at `http://localhost:3000`.

## Viewing Livestreams

### Accessing the Livestream Page

1. Open your web browser and navigate to `http://localhost:3000`.
2. You will see the LiveSitter application with the livestream viewer on the homepage.

### Setting Up an RTSP Stream

1. In the "RTSP URL" input field, enter the URL of your RTSP stream.
   - Example: `rtsp://demo.rtsp.stream/movie`
   - For testing, you can use public RTSP streams like:
     - `rtsp://demo.rtsp.stream/movie`
     - `rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4`

2. Click the "Load Stream" button to start the livestream.

### Creating Your Own RTSP Stream

If you want to create your own RTSP stream for testing:

1. You can use tools like RTSP Simple Server, FFmpeg, or OBS Studio to create an RTSP stream from a local video file.
2. For a quick test, you can use online services like RTSP.me that allow you to create temporary RTSP streams.

### Video Controls

The video player provides basic controls:
- **Play/Pause**: Toggle playback of the livestream
- **Mute/Unmute**: Toggle audio
- **Volume Slider**: Adjust the volume level

## Managing Overlays

### Accessing the Overlay Manager

1. Click on "Overlay Manager" in the navigation menu.
2. You will be taken to the overlay management page where you can create, edit, and delete overlays.

### Creating a New Overlay

1. In the "Create New Overlay" form:
   - Enter a name for your overlay
   - Select the type (text or image)
   - For text overlays:
     - Enter the text content
     - Choose text color, font size, and weight
   - For image overlays:
     - Enter the URL of the image
   - Set the position (X and Y as percentages of the video size)
   - Set the size (width and height in pixels)
   - Click "Create Overlay"

### Editing an Overlay

1. In the "Your Overlays" section, find the overlay you want to edit.
2. Click the "Edit" button.
3. The form will be populated with the overlay's current settings.
4. Make your changes and click "Update Overlay".

### Deleting an Overlay

1. In the "Your Overlays" section, find the overlay you want to delete.
2. Click the "Delete" button.
3. Confirm the deletion when prompted.

### Viewing Overlays on the Livestream

1. Navigate back to the Livestream page.
2. Enter your RTSP URL and click "Load Stream".
3. Your saved overlays will automatically appear on top of the video.

## Troubleshooting

### Video Playback Issues

- **Stream not loading**: Ensure the RTSP URL is correct and the stream is active
- **Playback errors**: Some browsers have limitations with RTSP playback. Try using a different browser or ensure your RTSP stream is properly configured
- **Performance issues**: If the video is lagging, try reducing the quality of your RTSP stream

### Overlay Issues

- **Overlays not appearing**: Make sure you have created overlays in the Overlay Manager
- **Text overlays unreadable**: Adjust the text color to contrast with the video content
- **Image overlays not loading**: Ensure the image URL is accessible and the image format is supported (JPG, PNG, GIF)

### Connection Issues

- **Backend not responding**: Make sure the Flask server is running on port 5000
- **Database errors**: Verify that MongoDB is running and accessible
- **CORS errors**: Ensure that the backend and frontend are running on the expected ports

### Browser Compatibility

LiveSitter works best with modern browsers:
- Google Chrome (recommended)
- Mozilla Firefox
- Microsoft Edge
- Safari

## Additional Resources

- For API documentation, see [API_DOCS.md](./API_DOCS.md)
- For technical details about the implementation, refer to the README.md file
