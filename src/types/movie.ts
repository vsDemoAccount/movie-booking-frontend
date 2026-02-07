export interface Movie {
    id: number;
    title: string;
    genre: string[];
    rating: number;
    duration: string;
    language: string;
    image: string;
    description: string;
    showtimes: string[];
    theaters: string[];
    price: number;
}

export interface Theater {
    id: number;
    name: string;
    location: string;
    screens: number;
}

export interface Showtime {
    id: number;
    movieId: number;
    theaterId: number;
    time: string;
    date: string;
    availableSeats: number;
}

export interface Booking {
    id: number;
    movieId: number;
    theaterId: number;
    showtimeId: number;
    seats: number;
    totalPrice: number;
    bookingDate: string;
    status: 'confirmed' | 'cancelled' | 'pending';
}
