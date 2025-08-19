# LiveSitter API Documentation

This document provides details on how to interact with the LiveSitter API for managing overlays on RTSP livestreams.

## Base URL

All API endpoints are relative to:

```
http://localhost:5000
```

## Authentication

Currently, the API does not require authentication.

## API Endpoints

### Overlays

#### Get All Overlays

Retrieves a list of all overlays.

- **URL**: `/api/overlays`
- **Method**: `GET`
- **URL Parameters**: None
- **Success Response**:
  - **Code**: 200
  - **Content**:
    ```json
    [
      {
        "_id": "60d21b4667d0d8992e610c85",
        "name": "Channel Logo",
        "type": "image",
        "content": "https://example.com/logo.png",
        "position": {
          "x": 10,
          "y": 10
        },
        "size": {
          "width": 100,
          "height": 50
        }
      },
      {
        "_id": "60d21b4667d0d8992e610c86",
        "name": "Welcome Text",
        "type": "text",
        "content": "Welcome to the livestream!",
        "position": {
          "x": 50,
          "y": 20
        },
        "size": {
          "width": 300,
          "height": 50
        },
        "textColor": "#ffffff",
        "fontSize": 24,
        "fontWeight": "bold"
      }
    ]
    ```

#### Get a Specific Overlay

Retrieves details of a specific overlay.

- **URL**: `/api/overlays/:id`
- **Method**: `GET`
- **URL Parameters**: 
  - `id`: The ID of the overlay to retrieve
- **Success Response**:
  - **Code**: 200
  - **Content**:
    ```json
    {
      "_id": "60d21b4667d0d8992e610c85",
      "name": "Channel Logo",
      "type": "image",
      "content": "https://example.com/logo.png",
      "position": {
        "x": 10,
        "y": 10
      },
      "size": {
        "width": 100,
        "height": 50
      }
    }
    ```
- **Error Response**:
  - **Code**: 404
  - **Content**:
    ```json
    {
      "error": "Overlay not found"
    }
    ```

#### Create a New Overlay

Creates a new overlay.

- **URL**: `/api/overlays`
- **Method**: `POST`
- **Data Parameters**:
  ```json
  {
    "name": "Channel Logo",
    "type": "image",
    "content": "https://example.com/logo.png",
    "position": {
      "x": 10,
      "y": 10
    },
    "size": {
      "width": 100,
      "height": 50
    }
  }
  ```
  
  For text overlays:
  ```json
  {
    "name": "Welcome Text",
    "type": "text",
    "content": "Welcome to the livestream!",
    "position": {
      "x": 50,
      "y": 20
    },
    "size": {
      "width": 300,
      "height": 50
    },
    "textColor": "#ffffff",
    "fontSize": 24,
    "fontWeight": "bold"
  }
  ```

- **Required Fields**:
  - `name`: Name of the overlay
  - `type`: Type of overlay (`text` or `image`)
  - `content`: Text content or image URL
  - `position`: Object containing x and y coordinates (as percentages)
  - `size`: Object containing width and height (in pixels)

- **Optional Fields** (for text overlays):
  - `textColor`: Color of the text (hex code)
  - `fontSize`: Size of the text in pixels
  - `fontWeight`: Weight of the text (`normal` or `bold`)

- **Success Response**:
  - **Code**: 201
  - **Content**: The created overlay object with its ID

- **Error Response**:
  - **Code**: 400
  - **Content**:
    ```json
    {
      "error": "Missing required field: name"
    }
    ```

#### Update an Overlay

Updates an existing overlay.

- **URL**: `/api/overlays/:id`
- **Method**: `PUT`
- **URL Parameters**: 
  - `id`: The ID of the overlay to update
- **Data Parameters**: Same as for creating an overlay, but fields are optional
- **Success Response**:
  - **Code**: 200
  - **Content**: The updated overlay object
- **Error Response**:
  - **Code**: 404
  - **Content**:
    ```json
    {
      "error": "Overlay not found"
    }
    ```

#### Delete an Overlay

Deletes an overlay.

- **URL**: `/api/overlays/:id`
- **Method**: `DELETE`
- **URL Parameters**: 
  - `id`: The ID of the overlay to delete
- **Success Response**:
  - **Code**: 200
  - **Content**:
    ```json
    {
      "message": "Overlay deleted successfully"
    }
    ```
- **Error Response**:
  - **Code**: 404
  - **Content**:
    ```json
    {
      "error": "Overlay not found"
    }
    ```

## Data Models

### Overlay

| Field       | Type     | Description                                     |
|-------------|----------|-------------------------------------------------|
| _id         | ObjectId | Unique identifier for the overlay               |
| name        | String   | Name of the overlay                             |
| type        | String   | Type of overlay (`text` or `image`)             |
| content     | String   | Text content or image URL                       |
| position    | Object   | Position of the overlay on the video            |
| position.x  | Number   | Horizontal position as percentage (0-100)       |
| position.y  | Number   | Vertical position as percentage (0-100)         |
| size        | Object   | Size of the overlay                             |
| size.width  | Number   | Width of the overlay in pixels                  |
| size.height | Number   | Height of the overlay in pixels                 |
| textColor   | String   | (Optional) Color of text for text overlays      |
| fontSize    | Number   | (Optional) Font size for text overlays          |
| fontWeight  | String   | (Optional) Font weight for text overlays        |

## Error Handling

The API returns appropriate HTTP status codes and error messages in JSON format:

- `400 Bad Request`: When the request is malformed or missing required fields
- `404 Not Found`: When the requested resource does not exist
- `500 Internal Server Error`: When an unexpected error occurs on the server
