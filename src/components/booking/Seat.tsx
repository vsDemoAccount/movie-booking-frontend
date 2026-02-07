import React from 'react';
import { cn } from '@/lib/utils';

interface SeatProps {
  seatId: string;
  isBooked?: boolean;
  isSelected?: boolean;
  onClick?: (seatId: string) => void;
}

export default function Seat({ seatId, isBooked = false, isSelected = false, onClick }: SeatProps) {
  const handleClick = () => {
    if (!isBooked && onClick) {
      onClick(seatId);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={isBooked}
      className={cn(
        'w-8 h-8 rounded border transition-colors',
        isBooked && 'bg-red-500 cursor-not-allowed',
        isSelected && 'bg-green-500',
        !isBooked && !isSelected && 'bg-gray-200 hover:bg-gray-300'
      )}
    >
      {seatId}
    </button>
  );
}
