"use client";

import { MovieCard } from "@/components/movies/MovieCard";
import { Movie } from "@/types/movie";

interface MovieGridProps {
  movies: Movie[];
  onMovieSelect: (movie: Movie) => void;
}

export function MovieGrid({ movies, onMovieSelect }: MovieGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onBookNow={onMovieSelect}
        />
      ))}
    </div>
  );
}
