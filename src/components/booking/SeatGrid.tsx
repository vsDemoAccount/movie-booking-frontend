import React from 'react';
import Seat from './Seat';

interface SeatGridProps {
  rows: number;
  seatsPerRow: number;
  bookedSeats?: string[];
  onSeatSelect?: (seatId: string) => void;
}

export default function SeatGrid({ rows, seatsPerRow, bookedSeats = [], onSeatSelect }: SeatGridProps) {
  return (
    <div className="space-y-2">
      {/* Seat grid layout */}
    </div>
  );
}
