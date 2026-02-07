"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Star } from "lucide-react";
import { Movie } from "@/types/movie";

interface MovieCardProps {
  movie: Movie;
  onBookNow: (movie: Movie) => void;
}

export function MovieCard({ movie, onBookNow }: MovieCardProps) {
  return (
    <Card
      className="bg-slate-900/50 border-slate-800 hover:border-red-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-red-500/10 overflow-hidden group"
    >
      {/* Movie Poster */}
      <div className="relative overflow-hidden">
        <img
          src={movie.image}
          alt={movie.title}
          className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4 flex items-center gap-1 bg-yellow-500/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <Star className="h-4 w-4 fill-yellow-900 text-yellow-900" />
          <span className="font-bold text-yellow-900">{movie.rating}</span>
        </div>
      </div>

      {/* Movie Info */}
      <CardHeader>
        <CardTitle className="text-2xl text-white">{movie.title}</CardTitle>
        <CardDescription className="text-slate-400">
          {movie.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Genre Badges */}
        <div className="flex flex-wrap gap-2">
          {movie.genre.map((g) => (
            <Badge key={g} variant="secondary" className="bg-slate-800 text-slate-300">
              {g}
            </Badge>
          ))}
        </div>

        {/* Duration & Language */}
        <div className="flex items-center gap-4 text-sm text-slate-400">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{movie.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="font-semibold">{movie.language}</span>
          </div>
        </div>

        {/* Price */}
        <div className="text-2xl font-bold text-white">
          ₹{movie.price}
          <span className="text-sm text-slate-400 font-normal"> per seat</span>
        </div>
      </CardContent>

      {/* Book Now Button */}
      <CardFooter>
        <Button
          className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-semibold"
          onClick={() => onBookNow(movie)}
        >
          Book Now
        </Button>
      </CardFooter>
    </Card>
  );
}
