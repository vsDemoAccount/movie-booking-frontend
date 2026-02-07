"use client";

import { Button } from "@/components/ui/button";
import { Ticket } from "lucide-react";

export function Header() {
    return (
        <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 py-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Ticket className="h-8 w-8 text-red-500" />
                        <h1 className="text-3xl font-bold bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">
                            CineBook
                        </h1>
                    </div>
                    <nav className="flex gap-6">
                        <Button variant="ghost" className="text-slate-300 hover:text-white">
                            Movies
                        </Button>
                        <Button variant="ghost" className="text-slate-300 hover:text-white">
                            Theaters
                        </Button>
                        <Button variant="ghost" className="text-slate-300 hover:text-white">
                            My Bookings
                        </Button>
                    </nav>
                </div>
            </div>
        </header>
    );
}
