"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Calendar, MapPin } from "lucide-react";
import { Movie } from "@/types/movie";

interface BookingDialogProps {
    movie: Movie | null;
    isOpen: boolean;
    onClose: () => void;
}

export function BookingDialog({ movie, isOpen, onClose }: BookingDialogProps) {
    const [selectedShowtime, setSelectedShowtime] = useState<string>("");
    const [selectedTheater, setSelectedTheater] = useState<string>("");
    const [seats, setSeats] = useState<number>(1);

    const handleBooking = () => {
        if (movie && selectedShowtime && selectedTheater) {
            alert(`Booking confirmed!\n\nMovie: ${movie.title}\nTheater: ${selectedTheater}\nShowtime: ${selectedShowtime}\nSeats: ${seats}\nTotal: ₹${movie.price * seats}`);
            handleClose();
        }
    };

    const handleClose = () => {
        setSelectedShowtime("");
        setSelectedTheater("");
        setSeats(1);
        onClose();
    };

    if (!movie) return null;

    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-2xl">
                <DialogHeader>
                    <DialogTitle className="text-2xl">{movie.title}</DialogTitle>
                    <DialogDescription className="text-slate-400">
                        Select your preferred showtime and theater
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 py-4">
                    {/* Theater Selection */}
                    <div className="space-y-3">
                        <Label className="text-base flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            Select Theater
                        </Label>
                        <div className="grid grid-cols-2 gap-3">
                            {movie.theaters.map((theater) => (
                                <Button
                                    key={theater}
                                    variant={selectedTheater === theater ? "default" : "outline"}
                                    className={selectedTheater === theater
                                        ? "bg-red-500 hover:bg-red-600 border-red-500"
                                        : "border-slate-700 hover:border-red-500 text-slate-300"
                                    }
                                    onClick={() => setSelectedTheater(theater)}
                                >
                                    {theater}
                                </Button>
                            ))}
                        </div>
                    </div>

                    {/* Showtime Selection */}
                    <div className="space-y-3">
                        <Label className="text-base flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            Select Showtime
                        </Label>
                        <div className="grid grid-cols-2 gap-3">
                            {movie.showtimes.map((time) => (
                                <Button
                                    key={time}
                                    variant={selectedShowtime === time ? "default" : "outline"}
                                    className={selectedShowtime === time
                                        ? "bg-red-500 hover:bg-red-600 border-red-500"
                                        : "border-slate-700 hover:border-red-500 text-slate-300"
                                    }
                                    onClick={() => setSelectedShowtime(time)}
                                >
                                    {time}
                                </Button>
                            ))}
                        </div>
                    </div>

                    {/* Seat Selection */}
                    <div className="space-y-3">
                        <Label className="text-base">Number of Seats</Label>
                        <div className="flex items-center gap-4">
                            <Button
                                variant="outline"
                                size="icon"
                                className="border-slate-700"
                                onClick={() => setSeats(Math.max(1, seats - 1))}
                            >
                                -
                            </Button>
                            <span className="text-2xl font-bold w-12 text-center">{seats}</span>
                            <Button
                                variant="outline"
                                size="icon"
                                className="border-slate-700"
                                onClick={() => setSeats(Math.min(10, seats + 1))}
                            >
                                +
                            </Button>
                        </div>
                    </div>

                    {/* Total Price */}
                    <div className="bg-slate-800/50 rounded-lg p-4 flex justify-between items-center">
                        <span className="text-lg">Total Amount</span>
                        <span className="text-3xl font-bold text-red-500">
                            ₹{movie.price * seats}
                        </span>
                    </div>
                </div>

                <DialogFooter>
                    <Button
                        className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-semibold py-6 text-lg"
                        onClick={handleBooking}
                        disabled={!selectedShowtime || !selectedTheater}
                    >
                        Confirm Booking
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
