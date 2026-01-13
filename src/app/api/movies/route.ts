import { NextResponse } from 'next/server';

// Mock movie data
const movies = [
    {
        id: 1,
        title: "The Night Manager",
        poster: "https://image.tmdb.org/t/p/w500/kYO6GXSG7MqDG3N7mF4Z2Qx7eFQ.jpg",
        backdrop: "https://image.tmdb.org/t/p/original/aKz3lXU71wqdslC1IYRC3yHD6yw.jpg",
        rating: 8.1,
        releaseDate: "Feb 21, 2016",
        overview: "A former British soldier is recruited by a spy agency to infiltrate a deadly arms dealer's inner circle.",
        genre: ["Drama", "Thriller"],
        type: "movie"
    },
    {
        id: 2,
        title: "Stranger Things",
        poster: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
        backdrop: "https://image.tmdb.org/t/p/original/rcA17r3hfHtRrk3Xs3hXrgGeSGT.jpg",
        rating: 8.6,
        releaseDate: "Jul 15, 2016",
        overview: "When a young boy disappears, his mother must confront terrifying supernatural forces to get him back.",
        genre: ["Drama", "Fantasy", "Horror"],
        type: "series"
    },
    {
        id: 3,
        title: "The Pitt",
        poster: "https://image.tmdb.org/t/p/w500/bEHVB7B1LMh3SZJpY6zJmGP7F3.jpg",
        backdrop: "https://image.tmdb.org/t/p/original/kVqqvTjXlLFLNj3kNjSiVqB8G8.jpg",
        rating: 7.8,
        releaseDate: "Jan 03, 2025",
        overview: "A medical drama set in a Pittsburgh hospital, following the intense lives of its staff.",
        genre: ["Drama", "Medical"],
        type: "series"
    },
    {
        id: 4,
        title: "Our Last Adventure",
        poster: "https://image.tmdb.org/t/p/w500/8xMVDLO6zyTqJVXjKTwZ7Xjt9dY.jpg",
        backdrop: "https://image.tmdb.org/t/p/original/3H5hCSz3GH3gTT8wE8YRBzMpC8N.jpg",
        rating: 7.5,
        releaseDate: "Dec 12, 2024",
        overview: "A group of friends embark on one final journey that will change their lives forever.",
        genre: ["Adventure", "Drama"],
        type: "movie"
    },
    {
        id: 5,
        title: "One Battle After Another",
        poster: "https://image.tmdb.org/t/p/w500/5i2xBBAFfBLjNs8U5wZf9tNLx5Q.jpg",
        backdrop: "https://image.tmdb.org/t/p/original/5n9KJvLFZD9gVSvMDv4Fj3LgvLQ.jpg",
        rating: 7.2,
        releaseDate: "Sep 23, 2023",
        overview: "A warrior faces endless battles in a world torn apart by war and chaos.",
        genre: ["Action", "War"],
        type: "movie"
    },
    {
        id: 6,
        title: "Hell's Paradise",
        poster: "https://image.tmdb.org/t/p/w500/bFLXhNL6EGxLyLr5P1Xwgp94qLh.jpg",
        backdrop: "https://image.tmdb.org/t/p/original/2FoEZclLPCF5Pb6SWZbrKwPH8Bq.jpg",
        rating: 8.3,
        releaseDate: "Apr 01, 2023",
        overview: "A death row convict is offered a chance at freedom if he can retrieve the elixir of immortality.",
        genre: ["Anime", "Action", "Fantasy"],
        type: "series"
    },
    {
        id: 7,
        title: "Solitude",
        poster: "https://image.tmdb.org/t/p/w500/kRNnTzKD2NMBwHqmhMH2Hsr3v6X.jpg",
        backdrop: "https://image.tmdb.org/t/p/original/8GVpCqfmBshBwPZbzaRnLPCzHDn.jpg",
        rating: 6.9,
        releaseDate: "Nov 05, 2022",
        overview: "A lone survivor navigates the aftermath of a global catastrophe.",
        genre: ["Sci-Fi", "Drama"],
        type: "movie"
    },
    {
        id: 8,
        title: "HikariU",
        poster: "https://image.tmdb.org/t/p/w500/qXRbRr8WLvVQx5qdwDKLj8GkZ9x.jpg",
        backdrop: "https://image.tmdb.org/t/p/original/9nhjGaFLKtddDPtPaX5EmKqsWdH.jpg",
        rating: 7.6,
        releaseDate: "Feb 14, 2024",
        overview: "A young idol discovers her true power in a world of music and magic.",
        genre: ["Animation", "Music"],
        type: "movie"
    },
    {
        id: 9,
        title: "Monster",
        poster: "https://image.tmdb.org/t/p/w500/4sHeTAp65WrSSuc05nRBKddhBxO.jpg",
        backdrop: "https://image.tmdb.org/t/p/original/kwHJdJlNK0ZpXfJFWvGxMFWkGrc.jpg",
        rating: 8.9,
        releaseDate: "Apr 17, 2004",
        overview: "A brilliant surgeon gets caught up in a web of conspiracy after saving a young boy's life.",
        genre: ["Anime", "Thriller", "Mystery"],
        type: "series"
    },
    {
        id: 10,
        title: "Dark Waters",
        poster: "https://image.tmdb.org/t/p/w500/6v4GNXktp5Y1j3RB6bkfXQhZQvQ.jpg",
        backdrop: "https://image.tmdb.org/t/p/original/6fT6mhQFkLBNJHmvaQ86zQNWN8N.jpg",
        rating: 7.4,
        releaseDate: "Mar 08, 2023",
        overview: "Deep beneath the ocean, a team of explorers uncovers an ancient terror.",
        genre: ["Horror", "Thriller"],
        type: "movie"
    }
];

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type'); // 'movie' or 'series'
    const search = searchParams.get('search');
    const trending = searchParams.get('trending'); // 'today' or 'week'

    let filteredMovies = [...movies];

    // Filter by type
    if (type) {
        filteredMovies = filteredMovies.filter(m => m.type === type);
    }

    // Filter by search query
    if (search) {
        const query = search.toLowerCase();
        filteredMovies = filteredMovies.filter(m =>
            m.title.toLowerCase().includes(query) ||
            m.overview.toLowerCase().includes(query)
        );
    }

    // Sort by trending (simulate different ordering)
    if (trending === 'today') {
        filteredMovies = filteredMovies.sort((a, b) => b.rating - a.rating);
    } else if (trending === 'week') {
        filteredMovies = filteredMovies.sort((a, b) =>
            new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
        );
    }

    return NextResponse.json({
        success: true,
        count: filteredMovies.length,
        data: filteredMovies
    });
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { title, poster, rating, releaseDate, overview, genre, type } = body;

        if (!title || !poster) {
            return NextResponse.json(
                { success: false, message: 'Title and poster are required' },
                { status: 400 }
            );
        }

        const newMovie = {
            id: movies.length + 1,
            title,
            poster,
            backdrop: poster,
            rating: rating || 0,
            releaseDate: releaseDate || new Date().toLocaleDateString(),
            overview: overview || '',
            genre: genre || [],
            type: type || 'movie'
        };

        movies.push(newMovie);

        return NextResponse.json({
            success: true,
            message: 'Movie added successfully',
            data: newMovie
        }, { status: 201 });
    } catch (error) {
        return NextResponse.json(
            { success: false, message: 'Invalid request body' },
            { status: 400 }
        );
    }
}
