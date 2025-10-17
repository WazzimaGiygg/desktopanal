'use client';

import { useWindows } from '@/hooks/use-windows';
import DraggableWindow from './DraggableWindow';

export default function WindowManager() {
  const { windows } = useWindows();

  return (
    <>
      {windows.map(window => (
        <DraggableWindow key={window.id} window={window} />
      ))}
    </>
  );
}
