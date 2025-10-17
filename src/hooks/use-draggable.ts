'use client';

import { useState, useCallback, useRef, useEffect } from 'react';

interface DraggableOptions {
  initialPosition?: { x: number; y: number };
  onDragStart?: () => void;
  onDragEnd?: (pos: { x: number; y: number }) => void;
}

export const useDraggable = (options: DraggableOptions = {}) => {
  const { initialPosition = { x: 0, y: 0 }, onDragStart, onDragEnd } = options;
  const [position, setPosition] = useState(initialPosition);
  const isDragging = useRef(false);
  const dragStartPos = useRef({ x: 0, y: 0 });
  const elementStartPos = useRef({ x: 0, y: 0 });

  const handleMouseDown = useCallback((e: React.MouseEvent<HTMLElement>) => {
    // Only drag with left mouse button, and not on inputs/buttons/textarea
    const target = e.target as HTMLElement;
    if (e.button !== 0 || ['INPUT', 'BUTTON', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.closest('button')) {
      return;
    }
    
    e.preventDefault();
    isDragging.current = true;
    dragStartPos.current = { x: e.clientX, y: e.clientY };
    elementStartPos.current = position;
    onDragStart?.();
  }, [position, onDragStart]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging.current) return;
    
    e.preventDefault();
    const deltaX = e.clientX - dragStartPos.current.x;
    const deltaY = e.clientY - dragStartPos.current.y;

    setPosition({
      x: elementStartPos.current.x + deltaX,
      y: elementStartPos.current.y + deltaY,
    });
  }, []);

  const handleMouseUp = useCallback((e: MouseEvent) => {
    if (!isDragging.current) return;
    
    e.preventDefault();
    isDragging.current = false;
    const finalPos = {
        x: elementStartPos.current.x + (e.clientX - dragStartPos.current.x),
        y: elementStartPos.current.y + (e.clientY - dragStartPos.current.y),
    };
    onDragEnd?.(finalPos);
  }, [onDragEnd]);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp]);
  
  // Effect to update position if initialPosition prop changes
  useEffect(() => {
    setPosition(initialPosition);
  }, [initialPosition.x, initialPosition.y]);

  return {
    position,
    handleMouseDown,
  };
};
