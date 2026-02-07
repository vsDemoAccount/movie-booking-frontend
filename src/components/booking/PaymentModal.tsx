import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

interface PaymentModalProps {
  open: boolean;
  onClose: () => void;
  amount: number;
  onPaymentSuccess?: () => void;
}

export default function PaymentModal({ open, onClose, amount, onPaymentSuccess }: PaymentModalProps) {
  const [upiId, setUpiId] = useState('');

  const handlePayment = () => {
    // Payment logic here
    onPaymentSuccess?.();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Payment</DialogTitle>
          <DialogDescription>Complete your payment to confirm booking</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="upi">UPI ID</Label>
            <Input
              id="upi"
              placeholder="yourname@upi"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
            />
          </div>
          <div className="flex justify-between items-center">
            <span className="font-semibold">Total Amount:</span>
            <span className="text-2xl font-bold">₹{amount}</span>
          </div>
          <Button onClick={handlePayment} className="w-full">
            Pay Now
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
