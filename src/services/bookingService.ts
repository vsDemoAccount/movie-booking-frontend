import apiClient from '@/lib/axios';

export interface Seat {
  id: string;
  seatNumber: string;
  row: string;
  isBooked: boolean;
  price: number;
}

export interface ShowTime {
  id: string;
  movieId: string;
  theaterId: string;
  startTime: string;
  endTime: string;
  availableSeats: number;
}

export interface BookingRequest {
  showtimeId: string;
  seatIds: string[];
  paymentMethod: string;
  upiId?: string;
}

export interface Booking {
  id: string;
  userId: string;
  showtimeId: string;
  seats: Seat[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  bookingDate: string;
}

export const bookingService = {
  /**
   * Get available seats for a showtime
   */
  async getSeats(showtimeId: string): Promise<Seat[]> {
    const response = await apiClient.get(`/bookings/showtimes/${showtimeId}/seats`);
    return response.data;
  },

  /**
   * Create a new booking
   */
  async createBooking(bookingData: BookingRequest): Promise<Booking> {
    const response = await apiClient.post('/bookings', bookingData);
    return response.data;
  },

  /**
   * Get user's bookings
   */
  async getMyBookings(): Promise<Booking[]> {
    const response = await apiClient.get('/bookings/my-bookings');
    return response.data;
  },

  /**
   * Get booking by ID
   */
  async getBookingById(id: string): Promise<Booking> {
    const response = await apiClient.get(`/bookings/${id}`);
    return response.data;
  },

  /**
   * Cancel a booking
   */
  async cancelBooking(id: string): Promise<void> {
    await apiClient.delete(`/bookings/${id}`);
  },

  /**
   * Process payment
   */
  async processPayment(bookingId: string, paymentData: { upiId: string; amount: number }) {
    const response = await apiClient.post(`/bookings/${bookingId}/payment`, paymentData);
    return response.data;
  },
};

export default bookingService;
