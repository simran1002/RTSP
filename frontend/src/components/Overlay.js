import React from 'react';
import Draggable from 'react-draggable';
import { Resizable } from 'react-resizable';
import './Overlay.css';

const Overlay = ({ overlay, onUpdate, isEditing }) => {
  const handleDrag = (e, data) => {
    if (!isEditing) return;
    
    const { x, y } = data;
    
    // Calculate position as percentage of parent container
    const parentElement = e.target.parentElement;
    const parentWidth = parentElement.offsetWidth;
    const parentHeight = parentElement.offsetHeight;
    
    const xPercent = (x / parentWidth) * 100;
    const yPercent = (y / parentHeight) * 100;
    
    onUpdate({
      ...overlay,
      position: {
        x: xPercent,
        y: yPercent
      }
    });
  };

  const handleResize = (e, { size }) => {
    if (!isEditing) return;
    
    onUpdate({
      ...overlay,
      size: {
        width: size.width,
        height: size.height
      }
    });
  };

  // Convert percentage position to pixels for Draggable
  const getPositionInPixels = () => {
    const parentElement = document.querySelector('.video-wrapper');
    if (!parentElement) return { x: 0, y: 0 };
    
    const parentWidth = parentElement.offsetWidth;
    const parentHeight = parentElement.offsetHeight;
    
    return {
      x: (overlay.position.x / 100) * parentWidth,
      y: (overlay.position.y / 100) * parentHeight
    };
  };

  const position = getPositionInPixels();

  return (
    <Draggable
      position={position}
      onDrag={handleDrag}
      disabled={!isEditing}
      bounds="parent"
    >
      <Resizable
        width={overlay.size.width}
        height={overlay.size.height}
        onResize={handleResize}
        resizeHandles={isEditing ? ['se'] : []}
        handle={<div className="resize-handle" />}
      >
        <div 
          className={`overlay ${isEditing ? 'editing' : ''}`}
          style={{
            width: overlay.size.width,
            height: overlay.size.height
          }}
        >
          {overlay.type === 'text' ? (
            <div 
              className="text-content"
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
          
          {isEditing && (
            <div className="overlay-controls">
              <span className="overlay-name">{overlay.name}</span>
            </div>
          )}
        </div>
      </Resizable>
    </Draggable>
  );
};

export default Overlay;
