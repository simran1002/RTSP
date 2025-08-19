from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
import os
from dotenv import load_dotenv
from bson.objectid import ObjectId
import json

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)
CORS(app)

# MongoDB connection
try:
    mongo_uri = os.getenv("MONGO_URI", "mongodb://localhost:27017/")
    client = MongoClient(mongo_uri)
    db = client.livesitter
    overlays_collection = db.overlays
    print("Connected to MongoDB")
except Exception as e:
    print(f"Error connecting to MongoDB: {e}")

# Custom JSON encoder to handle ObjectId
class JSONEncoder(json.JSONEncoder):
    def default(self, obj):
        if isinstance(obj, ObjectId):
            return str(obj)
        return super().default(obj)

app.json_encoder = JSONEncoder

# Routes
@app.route('/')
def index():
    return jsonify({"message": "Welcome to LiveSitter API"})

# CRUD operations for overlays
@app.route('/api/overlays', methods=['GET'])
def get_overlays():
    overlays = list(overlays_collection.find())
    return jsonify(overlays)

@app.route('/api/overlays/<id>', methods=['GET'])
def get_overlay(id):
    overlay = overlays_collection.find_one({"_id": ObjectId(id)})
    if overlay:
        return jsonify(overlay)
    return jsonify({"error": "Overlay not found"}), 404

@app.route('/api/overlays', methods=['POST'])
def create_overlay():
    data = request.json
    required_fields = ['name', 'type', 'content', 'position', 'size']
    
    # Validate required fields
    for field in required_fields:
        if field not in data:
            return jsonify({"error": f"Missing required field: {field}"}), 400
    
    # Insert the overlay
    result = overlays_collection.insert_one(data)
    
    # Return the created overlay with its ID
    created_overlay = overlays_collection.find_one({"_id": result.inserted_id})
    return jsonify(created_overlay), 201

@app.route('/api/overlays/<id>', methods=['PUT'])
def update_overlay(id):
    data = request.json
    
    # Update the overlay
    result = overlays_collection.update_one(
        {"_id": ObjectId(id)},
        {"$set": data}
    )
    
    if result.matched_count:
        updated_overlay = overlays_collection.find_one({"_id": ObjectId(id)})
        return jsonify(updated_overlay)
    return jsonify({"error": "Overlay not found"}), 404

@app.route('/api/overlays/<id>', methods=['DELETE'])
def delete_overlay(id):
    result = overlays_collection.delete_one({"_id": ObjectId(id)})
    
    if result.deleted_count:
        return jsonify({"message": "Overlay deleted successfully"})
    return jsonify({"error": "Overlay not found"}), 404

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
