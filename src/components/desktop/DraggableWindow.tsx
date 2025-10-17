'use client';

import React, { useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { useDraggable } from '@/hooks/use-draggable';
import { useWindows } from '@/hooks/use-windows';
import type { WindowInstance } from '@/types';

interface DraggableWindowProps {
  window: WindowInstance;
}

export default function DraggableWindow({ window: w }: DraggableWindowProps) {
  const { closeWindow, bringToFront, updateWindowPosition } = useWindows();
  const { position, handleMouseDown } = useDraggable({
    initialPosition: w.position,
    onDragStart: () => bringToFront(w.id),
    onDragEnd: (pos) => updateWindowPosition(w.id, pos),
  });

  useEffect(() => {
    bringToFront(w.id);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      className="fixed"
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        zIndex: w.zIndex,
        width: w.size.width,
        height: w.size.height,
      }}
      onMouseDown={() => bringToFront(w.id)}
    >
      <Card className="flex h-full w-full flex-col shadow-2xl">
        <CardHeader
          className="flex h-12 cursor-grab flex-row items-center justify-between space-y-0 rounded-t-lg bg-muted/50 p-2"
          onMouseDown={handleMouseDown}
        >
          <div className="flex items-center gap-2 pl-2">
            <w.icon className="h-5 w-5 text-muted-foreground" />
            <span className="font-medium select-none">{w.title}</span>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => closeWindow(w.id)}>
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </Button>
        </CardHeader>
        <CardContent className="flex-grow overflow-auto p-0">
          {w.content}
        </CardContent>
      </Card>
    </div>
  );
}
