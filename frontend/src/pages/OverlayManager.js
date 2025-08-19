import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './OverlayManager.css';

const OverlayManager = () => {
  const [overlays, setOverlays] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  
  // Form state
  const [formMode, setFormMode] = useState('create');
  const [currentOverlay, setCurrentOverlay] = useState({
    name: '',
    type: 'text',
    content: '',
    position: { x: 10, y: 10 },
    size: { width: 200, height: 50 },
    textColor: '#ffffff',
    fontSize: 16,
    fontWeight: 'normal'
  });
  const [selectedOverlayId, setSelectedOverlayId] = useState(null);

  // Fetch overlays from the backend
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

  useEffect(() => {
    fetchOverlays();
  }, []);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name.includes('.')) {
      // Handle nested properties like position.x
      const [parent, child] = name.split('.');
      setCurrentOverlay({
        ...currentOverlay,
        [parent]: {
          ...currentOverlay[parent],
          [child]: value
        }
      });
    } else {
      setCurrentOverlay({
        ...currentOverlay,
        [name]: value
      });
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      setError(null);
      setSuccess(null);
      
      if (formMode === 'create') {
        await axios.post('http://localhost:5000/api/overlays', currentOverlay);
        setSuccess('Overlay created successfully!');
      } else {
        await axios.put(`http://localhost:5000/api/overlays/${selectedOverlayId}`, currentOverlay);
        setSuccess('Overlay updated successfully!');
      }
      
      // Reset form and fetch updated overlays
      resetForm();
      fetchOverlays();
    } catch (err) {
      console.error('Error saving overlay:', err);
      setError('Failed to save overlay. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle overlay edit
  const handleEdit = (overlay) => {
    setFormMode('edit');
    setCurrentOverlay(overlay);
    setSelectedOverlayId(overlay._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle overlay delete
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this overlay?')) {
      try {
        setLoading(true);
        await axios.delete(`http://localhost:5000/api/overlays/${id}`);
        setSuccess('Overlay deleted successfully!');
        fetchOverlays();
      } catch (err) {
        console.error('Error deleting overlay:', err);
        setError('Failed to delete overlay. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  // Reset form to create mode
  const resetForm = () => {
    setFormMode('create');
    setCurrentOverlay({
      name: '',
      type: 'text',
      content: '',
      position: { x: 10, y: 10 },
      size: { width: 200, height: 50 },
      textColor: '#ffffff',
      fontSize: 16,
      fontWeight: 'normal'
    });
    setSelectedOverlayId(null);
  };

  return (
    <div className="overlay-manager">
      <h2>Overlay Manager</h2>
      
      <div className="overlay-form-container">
        <h3>{formMode === 'create' ? 'Create New Overlay' : 'Edit Overlay'}</h3>
        
        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}
        
        <form onSubmit={handleSubmit} className="overlay-form">
          <div className="form-group">
            <label htmlFor="name">Overlay Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={currentOverlay.name}
              onChange={handleInputChange}
              className="form-control"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="type">Overlay Type</label>
            <select
              id="type"
              name="type"
              value={currentOverlay.type}
              onChange={handleInputChange}
              className="form-control"
              required
            >
              <option value="text">Text</option>
              <option value="image">Image</option>
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="content">
              {currentOverlay.type === 'text' ? 'Text Content' : 'Image URL'}
            </label>
            <input
              type="text"
              id="content"
              name="content"
              value={currentOverlay.content}
              onChange={handleInputChange}
              className="form-control"
              required
              placeholder={currentOverlay.type === 'text' ? 'Enter text to display' : 'Enter image URL'}
            />
          </div>
          
          {currentOverlay.type === 'text' && (
            <>
              <div className="form-group">
                <label htmlFor="textColor">Text Color</label>
                <input
                  type="color"
                  id="textColor"
                  name="textColor"
                  value={currentOverlay.textColor}
                  onChange={handleInputChange}
                  className="form-control color-input"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="fontSize">Font Size (px)</label>
                <input
                  type="number"
                  id="fontSize"
                  name="fontSize"
                  value={currentOverlay.fontSize}
                  onChange={handleInputChange}
                  className="form-control"
                  min="8"
                  max="72"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="fontWeight">Font Weight</label>
                <select
                  id="fontWeight"
                  name="fontWeight"
                  value={currentOverlay.fontWeight}
                  onChange={handleInputChange}
                  className="form-control"
                >
                  <option value="normal">Normal</option>
                  <option value="bold">Bold</option>
                </select>
              </div>
            </>
          )}
          
          <div className="form-row">
            <div className="form-group half">
              <label htmlFor="position.x">X Position (%)</label>
              <input
                type="number"
                id="position.x"
                name="position.x"
                value={currentOverlay.position.x}
                onChange={handleInputChange}
                className="form-control"
                min="0"
                max="100"
                required
              />
            </div>
            
            <div className="form-group half">
              <label htmlFor="position.y">Y Position (%)</label>
              <input
                type="number"
                id="position.y"
                name="position.y"
                value={currentOverlay.position.y}
                onChange={handleInputChange}
                className="form-control"
                min="0"
                max="100"
                required
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group half">
              <label htmlFor="size.width">Width (px)</label>
              <input
                type="number"
                id="size.width"
                name="size.width"
                value={currentOverlay.size.width}
                onChange={handleInputChange}
                className="form-control"
                min="10"
                required
              />
            </div>
            
            <div className="form-group half">
              <label htmlFor="size.height">Height (px)</label>
              <input
                type="number"
                id="size.height"
                name="size.height"
                value={currentOverlay.size.height}
                onChange={handleInputChange}
                className="form-control"
                min="10"
                required
              />
            </div>
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {formMode === 'create' ? 'Create Overlay' : 'Update Overlay'}
            </button>
            
            {formMode === 'edit' && (
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
      
      <div className="overlays-list">
        <h3>Your Overlays</h3>
        
        {loading && <div className="loading">Loading...</div>}
        
        {overlays.length === 0 && !loading ? (
          <div className="no-overlays">
            <p>No overlays found. Create your first overlay above!</p>
          </div>
        ) : (
          <div className="overlay-grid">
            {overlays.map((overlay) => (
              <div key={overlay._id} className="overlay-card">
                <h4>{overlay.name}</h4>
                <div className="overlay-preview">
                  {overlay.type === 'text' ? (
                    <div 
                      className="text-preview"
                      style={{
                        color: overlay.textColor,
                        fontSize: `${overlay.fontSize}px`,
                        fontWeight: overlay.fontWeight
                      }}
                    >
                      {overlay.content}
                    </div>
                  ) : (
                    <div className="image-preview">
                      <img src={overlay.content} alt={overlay.name} />
                    </div>
                  )}
                </div>
                <div className="overlay-details">
                  <p><strong>Type:</strong> {overlay.type}</p>
                  <p><strong>Position:</strong> X: {overlay.position.x}%, Y: {overlay.position.y}%</p>
                  <p><strong>Size:</strong> {overlay.size.width}px × {overlay.size.height}px</p>
                </div>
                <div className="overlay-actions">
                  <button 
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleEdit(overlay)}
                  >
                    Edit
                  </button>
                  <button 
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(overlay._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OverlayManager;
