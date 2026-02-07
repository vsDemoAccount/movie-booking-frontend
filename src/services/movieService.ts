import apiClient from '@/lib/axios';

export interface Movie {
  id: string;
  title: string;
  description: string;
  posterUrl: string;
  bannerUrl?: string;
  genre: string[];
  language: string;
  duration: number;
  rating: number;
  releaseDate: string;
}

export interface MovieFilters {
  genre?: string;
  language?: string;
  search?: string;
}

export const movieService = {
  /**
   * Get all movies with optional filters
   */
  async getMovies(filters?: MovieFilters): Promise<Movie[]> {
    const params = new URLSearchParams();
    
    if (filters?.genre) params.append('genre', filters.genre);
    if (filters?.language) params.append('language', filters.language);
    if (filters?.search) params.append('search', filters.search);
    
    const response = await apiClient.get(`/movies?${params.toString()}`);
    return response.data;
  },

  /**
   * Get movie by ID
   */
  async getMovieById(id: string): Promise<Movie> {
    const response = await apiClient.get(`/movies/${id}`);
    return response.data;
  },

  /**
   * Get now showing movies
   */
  async getNowShowing(): Promise<Movie[]> {
    const response = await apiClient.get('/movies/now-showing');
    return response.data;
  },

  /**
   * Get upcoming movies
   */
  async getUpcoming(): Promise<Movie[]> {
    const response = await apiClient.get('/movies/upcoming');
    return response.data;
  },

  /**
   * Get movie showtimes
   */
  async getShowtimes(movieId: string, date?: string) {
    const params = date ? `?date=${date}` : '';
    const response = await apiClient.get(`/movies/${movieId}/showtimes${params}`);
    return response.data;
  },
};

export default movieService;
