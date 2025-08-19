# LiveSitter - RTSP Livestream with Overlay Manager

A full-stack application that allows users to view livestream video from RTSP sources and add custom overlays.

## Features

- Play livestream video from RTSP URLs
- Basic video controls (play, pause, volume)
- Custom overlay management (logos and text)
- CRUD operations for overlay settings
- Responsive design

## Tech Stack

- **Backend**: Python Flask
- **Database**: MongoDB
- **Frontend**: React
- **Video Streaming**: Compatible with RTSP

## Setup Instructions

### Backend Setup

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

5. Start the Flask server:
   ```
   python app.py
   ```

### Frontend Setup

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

## API Documentation

See [API_DOCS.md](./API_DOCS.md) for detailed API documentation.

## User Guide

See [USER_GUIDE.md](./USER_GUIDE.md) for instructions on how to use the application.
