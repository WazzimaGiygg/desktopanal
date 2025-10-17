import React from 'react';
import { Button } from '@/components/ui/button';

interface DesktopIconProps {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  onClick: () => void;
}

export default function DesktopIcon({ label, icon: Icon, onClick }: DesktopIconProps) {
  return (
    <Button
      variant="ghost"
      className="flex h-24 w-24 flex-col items-center justify-start gap-1 p-2 text-white hover:bg-white/10"
      onClick={onClick}
    >
      <div className="flex h-12 w-12 items-center justify-center">
        <Icon className="h-10 w-10 drop-shadow-lg" />
      </div>
      <span className="w-full truncate text-center text-sm font-normal drop-shadow-md">
        {label}
      </span>
    </Button>
  );
}
