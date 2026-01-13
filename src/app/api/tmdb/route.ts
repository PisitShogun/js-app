import { NextResponse } from 'next/server';

// TMDB API Configuration
// คุณต้องสมัคร API key ที่ https://www.themoviedb.org/settings/api
const TMDB_API_KEY = process.env.TMDB_API_KEY || '6402869ce04b9772bc4c2b5cff48a5f7';
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p';

// Image sizes available: w92, w154, w185, w342, w500, w780, original
const POSTER_SIZE = 'w500';
const BACKDROP_SIZE = 'w780';

interface TMDBMovie {
    id: number;
    title?: string;
    name?: string;
    poster_path: string | null;
    backdrop_path: string | null;
    vote_average: number;
    release_date?: string;
    first_air_date?: string;
    overview: string;
    media_type?: string;
}

interface TMDBResponse {
    results: TMDBMovie[];
    page: number;
    total_pages: number;
    total_results: number;
}

// Transform TMDB data to our format
function transformMovieData(movie: TMDBMovie, type: string = 'movie') {
    const title = movie.title || movie.name || 'Unknown';
    const releaseDate = movie.release_date || movie.first_air_date || '';

    return {
        id: movie.id,
        title: title,
        poster: movie.poster_path
            ? `${TMDB_IMAGE_BASE}/${POSTER_SIZE}${movie.poster_path}`
            : `https://via.placeholder.com/500x750/1a1d29/ffffff?text=${encodeURIComponent(title)}`,
        backdrop: movie.backdrop_path
            ? `${TMDB_IMAGE_BASE}/${BACKDROP_SIZE}${movie.backdrop_path}`
            : null,
        rating: Math.round(movie.vote_average * 10) / 10,
        releaseDate: releaseDate ? new Date(releaseDate).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        }) : 'N/A',
        overview: movie.overview,
        type: movie.media_type || type
    };
}

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const endpoint = searchParams.get('endpoint') || 'trending';
    const query = searchParams.get('query');
    const page = searchParams.get('page') || '1';
    const timeWindow = searchParams.get('time_window') || 'day'; // day or week
    const mediaType = searchParams.get('media_type') || 'all'; // movie, tv, or all

    let apiUrl = '';

    try {
        switch (endpoint) {
            case 'trending':
                // Trending movies/tv shows
                apiUrl = `${TMDB_BASE_URL}/trending/${mediaType}/${timeWindow}?api_key=${TMDB_API_KEY}&page=${page}`;
                break;

            case 'popular_movies':
                // Popular movies
                apiUrl = `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&page=${page}`;
                break;

            case 'popular_tv':
                // Popular TV shows
                apiUrl = `${TMDB_BASE_URL}/tv/popular?api_key=${TMDB_API_KEY}&page=${page}`;
                break;

            case 'now_playing':
                // Now playing in theaters
                apiUrl = `${TMDB_BASE_URL}/movie/now_playing?api_key=${TMDB_API_KEY}&page=${page}`;
                break;

            case 'upcoming':
                // Upcoming movies
                apiUrl = `${TMDB_BASE_URL}/movie/upcoming?api_key=${TMDB_API_KEY}&page=${page}`;
                break;

            case 'top_rated':
                // Top rated movies
                apiUrl = `${TMDB_BASE_URL}/movie/top_rated?api_key=${TMDB_API_KEY}&page=${page}`;
                break;

            case 'search':
                // Search movies/tv
                if (!query) {
                    return NextResponse.json({
                        success: false,
                        message: 'Search query is required'
                    }, { status: 400 });
                }
                apiUrl = `${TMDB_BASE_URL}/search/multi?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}&page=${page}`;
                break;

            case 'movie_videos':
                // Get trailers for a specific movie
                const movieId = searchParams.get('movie_id');
                if (!movieId) {
                    return NextResponse.json({
                        success: false,
                        message: 'Movie ID is required'
                    }, { status: 400 });
                }
                apiUrl = `${TMDB_BASE_URL}/movie/${movieId}/videos?api_key=${TMDB_API_KEY}`;

                const videosRes = await fetch(apiUrl);
                const videosData = await videosRes.json();

                // Filter for YouTube trailers
                const trailers = videosData.results
                    ?.filter((v: any) => v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser'))
                    .map((v: any) => ({
                        id: v.id,
                        key: v.key,
                        name: v.name,
                        type: v.type,
                        thumbnail: `https://img.youtube.com/vi/${v.key}/hqdefault.jpg`,
                        url: `https://www.youtube.com/watch?v=${v.key}`
                    })) || [];

                return NextResponse.json({
                    success: true,
                    data: trailers
                });

            default:
                return NextResponse.json({
                    success: false,
                    message: 'Invalid endpoint'
                }, { status: 400 });
        }

        // Fetch from TMDB
        const response = await fetch(apiUrl);

        if (!response.ok) {
            const errorData = await response.json();
            return NextResponse.json({
                success: false,
                message: errorData.status_message || 'TMDB API Error',
                hint: 'Make sure you have set TMDB_API_KEY in your .env.local file'
            }, { status: response.status });
        }

        const data: TMDBResponse = await response.json();

        // Transform the data
        const transformedData = data.results.map((item) =>
            transformMovieData(item, mediaType === 'tv' ? 'series' : 'movie')
        );

        return NextResponse.json({
            success: true,
            page: data.page,
            totalPages: data.total_pages,
            totalResults: data.total_results,
            data: transformedData
        });

    } catch (error) {
        console.error('TMDB API Error:', error);
        return NextResponse.json({
            success: false,
            message: 'Failed to fetch from TMDB',
            error: error instanceof Error ? error.message : 'Unknown error'
        }, { status: 500 });
    }
}
