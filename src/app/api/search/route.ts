import { NextResponse } from 'next/server';

// Combined search across movies, tv shows, and people
const searchData = {
    movies: [
        { id: 1, title: "The Night Manager", type: "movie", year: 2016, rating: 8.1 },
        { id: 2, title: "Stranger Things", type: "series", year: 2016, rating: 8.6 },
        { id: 3, title: "The Pitt", type: "series", year: 2025, rating: 7.8 },
        { id: 4, title: "Our Last Adventure", type: "movie", year: 2024, rating: 7.5 },
        { id: 5, title: "Hell's Paradise", type: "series", year: 2023, rating: 8.3 },
        { id: 6, title: "Dark Waters", type: "movie", year: 2023, rating: 7.4 },
        { id: 7, title: "Monster", type: "series", year: 2004, rating: 8.9 },
        { id: 8, title: "Solitude", type: "movie", year: 2022, rating: 6.9 },
    ],
    people: [
        { id: 1, name: "Tom Hiddleston", knownFor: "Actor", department: "Acting" },
        { id: 2, name: "Millie Bobby Brown", knownFor: "Actress", department: "Acting" },
        { id: 3, name: "Christopher Nolan", knownFor: "Director", department: "Directing" },
        { id: 4, name: "Hans Zimmer", knownFor: "Composer", department: "Sound" },
        { id: 5, name: "Quentin Tarantino", knownFor: "Director", department: "Directing" },
    ]
};

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const type = searchParams.get('type'); // 'movie', 'series', 'person', or null for all

    if (!query || query.length < 2) {
        return NextResponse.json({
            success: false,
            message: 'Search query must be at least 2 characters',
            data: { movies: [], people: [] }
        }, { status: 400 });
    }

    const searchQuery = query.toLowerCase();
    const results: any = { movies: [], people: [] };

    // Search movies/series
    if (!type || type === 'movie' || type === 'series') {
        results.movies = searchData.movies.filter(m => {
            const matchesQuery = m.title.toLowerCase().includes(searchQuery);
            const matchesType = !type || m.type === type;
            return matchesQuery && matchesType;
        });
    }

    // Search people
    if (!type || type === 'person') {
        results.people = searchData.people.filter(p =>
            p.name.toLowerCase().includes(searchQuery) ||
            p.knownFor.toLowerCase().includes(searchQuery)
        );
    }

    const totalResults = results.movies.length + results.people.length;

    return NextResponse.json({
        success: true,
        query: query,
        totalResults: totalResults,
        data: results
    });
}
