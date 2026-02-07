import { Movie } from "@/types/movie";

export const dummyMovies: Movie[] = [
    {
        id: 1,
        title: "Cosmic Odyssey",
        genre: ["Sci-Fi", "Adventure"],
        rating: 8.5,
        duration: "2h 28m",
        language: "English",
        image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500&h=750&fit=crop",
        description: "An epic journey through space and time as humanity searches for a new home among the stars.",
        showtimes: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"],
        theaters: ["PVR Cinemas", "INOX", "Cinepolis"],
        price: 250
    },
    {
        id: 2,
        title: "The Last Detective",
        genre: ["Mystery", "Thriller"],
        rating: 7.8,
        duration: "2h 15m",
        language: "English",
        image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&h=750&fit=crop",
        description: "A retired detective is pulled back into the game for one final case that will test everything he knows.",
        showtimes: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"],
        theaters: ["PVR Cinemas", "INOX"],
        price: 220
    },
    {
        id: 3,
        title: "Love in Paris",
        genre: ["Romance", "Drama"],
        rating: 7.2,
        duration: "1h 58m",
        language: "French",
        image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=500&h=750&fit=crop",
        description: "Two strangers meet by chance in the city of love and discover that fate has bigger plans for them.",
        showtimes: ["12:00 PM", "3:30 PM", "7:00 PM"],
        theaters: ["Cinepolis", "Carnival"],
        price: 200
    },
    {
        id: 4,
        title: "Shadow Warriors",
        genre: ["Action", "Adventure"],
        rating: 8.1,
        duration: "2h 35m",
        language: "English",
        image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&h=750&fit=crop",
        description: "Elite warriors must band together to stop an ancient evil from rising and destroying the world.",
        showtimes: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"],
        theaters: ["PVR Cinemas", "INOX", "Cinepolis"],
        price: 280
    },
    {
        id: 5,
        title: "Laugh Out Loud",
        genre: ["Comedy"],
        rating: 6.9,
        duration: "1h 45m",
        language: "English",
        image: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=500&h=750&fit=crop",
        description: "A hilarious comedy about a group of friends navigating life's absurdities with humor and heart.",
        showtimes: ["11:30 AM", "4:00 PM", "7:30 PM"],
        theaters: ["Carnival", "Fun Cinemas"],
        price: 180
    },
    {
        id: 6,
        title: "Haunted Mansion",
        genre: ["Horror", "Mystery"],
        rating: 7.5,
        duration: "2h 05m",
        language: "English",
        image: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=500&h=750&fit=crop",
        description: "A family moves into an old mansion only to discover its dark secrets and supernatural inhabitants.",
        showtimes: ["1:00 PM", "4:30 PM", "8:00 PM", "10:30 PM"],
        theaters: ["PVR Cinemas", "INOX"],
        price: 240
    }
];
