"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { MovieGrid } from "@/components/movies/MovieGrid";
import { BookingDialog } from "@/components/booking/BookingDialog";
import { dummyMovies } from "@/data/movies";
import { Movie } from "@/types/movie";

export default function MoviesPage() {
    const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleMovieSelect = (movie: Movie) => {
        setSelectedMovie(movie);
        setIsDialogOpen(true);
    };

    const handleCloseDialog = () => {
        setIsDialogOpen(false);
        setSelectedMovie(null);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
            <Header />

            {/* Hero Section */}
            <section className="container mx-auto px-4 py-12">
                <div className="text-center mb-12">
                    <h2 className="text-5xl font-bold text-white mb-4">
                        Now Showing
                    </h2>
                    <p className="text-slate-400 text-lg">
                        Book your favorite movies in just a few clicks
                    </p>
                </div>

                {/* Movie Grid */}
                <MovieGrid movies={dummyMovies} onMovieSelect={handleMovieSelect} />
            </section>

            {/* Booking Dialog */}
            <BookingDialog
                movie={selectedMovie}
                isOpen={isDialogOpen}
                onClose={handleCloseDialog}
            />
        </div>
    );
}
