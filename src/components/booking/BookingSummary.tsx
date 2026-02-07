import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface BookingSummaryProps {
  selectedSeats: string[];
  pricePerSeat: number;
  onConfirm?: () => void;
}

export default function BookingSummary({ selectedSeats, pricePerSeat, onConfirm }: BookingSummaryProps) {
  const totalPrice = selectedSeats.length * pricePerSeat;

  return (
    <Card className="p-4 sticky top-4">
      <h3 className="font-semibold mb-4">Booking Summary</h3>
      <div className="space-y-2 mb-4">
        <div className="flex justify-between">
          <span>Selected Seats:</span>
          <span>{selectedSeats.length}</span>
        </div>
        <div className="flex justify-between">
          <span>Price per Seat:</span>
          <span>₹{pricePerSeat}</span>
        </div>
        <div className="flex justify-between font-bold">
          <span>Total:</span>
          <span>₹{totalPrice}</span>
        </div>
      </div>
      <Button onClick={onConfirm} className="w-full" disabled={selectedSeats.length === 0}>
        Proceed to Payment
      </Button>
    </Card>
  );
}
