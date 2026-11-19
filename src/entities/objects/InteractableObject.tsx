// src/entities/objects/InteractableObject.tsx
import React, { forwardRef } from 'react';
import { GameObject } from '../../data/objects';

interface Props {
  data: GameObject;
  isFocused: boolean; // Add this prop
}

export const InteractableObject = forwardRef<HTMLDivElement, Props>(
  ({ data, isFocused }, ref) => {
    return (
      <div 
        ref={ref}
        className={`absolute flex items-center justify-center text-xs font-bold text-center border border-white/20 transition-colors ${data.color} ${isFocused ? 'z-50' : 'z-10'}`}
        style={{ 
          left: `${data.position.x}px`, 
          top: `${data.position.y}px`,
          width: `${data.size.width}px`,
          height: `${data.size.height}px` 
        }}
      >
        {data.label}
      </div>
    );
  }
);
