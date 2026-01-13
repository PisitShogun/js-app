import { NextResponse } from 'next/server';

// Mock trailer data
const trailers = [
    {
        id: 1,
        title: "Greenland 2: Migration",
        subtitle: "Taking things to the next level",
        thumbnail: "https://image.tmdb.org/t/p/w780/9cqNxkEiBPilBYhLu5u5cD9RRKV.jpg",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        category: "popular",
        views: 245000,
        releaseDate: "2025-01-15"
    },
    {
        id: 2,
        title: "Primulus",
        subtitle: "Quest",
        thumbnail: "https://image.tmdb.org/t/p/w780/70nxSw3mFBsGmtkvcs91PbjerwD.jpg",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        category: "streaming",
        views: 189000,
        releaseDate: "2025-02-01"
    },
    {
        id: 3,
        title: "Lee Cronin's The Mummy",
        subtitle: "Official Teaser",
        thumbnail: "https://image.tmdb.org/t/p/w780/xOMo8BRK7PfcJv9JCnx7s5TYN8v.jpg",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        category: "in_theaters",
        views: 567000,
        releaseDate: "2025-03-10"
    },
    {
        id: 4,
        title: "I Was a Stranger",
        subtitle: "We're all the same, but we're all connected",
        thumbnail: "https://image.tmdb.org/t/p/w780/jXJxMcVoEUWzQLgJxLLnNHHQjZ4.jpg",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        category: "on_tv",
        views: 98000,
        releaseDate: "2025-01-20"
    },
    {
        id: 5,
        title: "Nightfall",
        subtitle: "When darkness falls, heroes rise",
        thumbnail: "https://image.tmdb.org/t/p/w780/8UlWHLMpgZm9bx6QYh0NFoq67qZ.jpg",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        category: "popular",
        views: 432000,
        releaseDate: "2025-04-05"
    },
    {
        id: 6,
        title: "The Last Kingdom",
        subtitle: "Final Chapter",
        thumbnail: "https://image.tmdb.org/t/p/w780/5xXGRSj4bS4VqkO4DXLG8XpXcib.jpg",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        category: "streaming",
        views: 321000,
        releaseDate: "2025-02-28"
    },
    {
        id: 7,
        title: "Echoes of Tomorrow",
        subtitle: "The future is now",
        thumbnail: "https://image.tmdb.org/t/p/w780/7KL4yJ4JsbtS1BNRilUApLvMnc5.jpg",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        category: "for_rent",
        views: 154000,
        releaseDate: "2025-05-15"
    },
    {
        id: 8,
        title: "Shadow Warriors",
        subtitle: "From the creators of Dark Souls",
        thumbnail: "https://image.tmdb.org/t/p/w780/kYO6GXSG7MqDG3N7mF4Z2Qx7eFQ.jpg",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        category: "in_theaters",
        views: 678000,
        releaseDate: "2025-06-20"
    }
];

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category'); // popular, streaming, on_tv, for_rent, in_theaters
    const limit = parseInt(searchParams.get('limit') || '10');

    let filteredTrailers = [...trailers];

    // Filter by category
    if (category && category !== 'all') {
        filteredTrailers = filteredTrailers.filter(t => t.category === category);
    }

    // Sort by views (most popular first)
    filteredTrailers = filteredTrailers.sort((a, b) => b.views - a.views);

    // Apply limit
    filteredTrailers = filteredTrailers.slice(0, limit);

    return NextResponse.json({
        success: true,
        count: filteredTrailers.length,
        data: filteredTrailers,
        categories: ['popular', 'streaming', 'on_tv', 'for_rent', 'in_theaters']
    });
}
