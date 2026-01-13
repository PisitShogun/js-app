'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

// Types
interface Movie {
  id: number;
  title: string;
  poster: string;
  backdrop?: string;
  rating: number;
  releaseDate: string;
  overview: string;
  type: string;
}

interface Trailer {
  id: string;
  key: string;
  name: string;
  type: string;
  thumbnail: string;
  url: string;
  movieTitle?: string;
}

// Navbar Component
function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link href="/" className="logo">MOVIEDB</Link>
        </div>

        <ul className="nav-links">
          <li><Link href="/movies" className="nav-link">Movies</Link></li>
          <li><Link href="/tv-shows" className="nav-link">TV Shows</Link></li>
          <li><Link href="/people" className="nav-link">People</Link></li>
          <li><Link href="/more" className="nav-link">More</Link></li>
        </ul>

        <div className="nav-actions">
          <button className="nav-icon" title="Add">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </button>
          <button className="nav-icon" title="Language">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
            </svg>
          </button>
          <button className="nav-icon" title="Notifications">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
          </button>
          <div className="user-avatar">U</div>
        </div>
      </div>
    </nav>
  );
}

// Hero Section Component
function HeroSection({ onSearch }: { onSearch: (query: string) => void }) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Welcome.</h1>
        <p className="hero-subtitle">
          Millions of movies, TV shows and people to discover. Explore now.
        </p>

        <form onSubmit={handleSearch} className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Search for a movie, tv show, person..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="search-btn">Search</button>
        </form>
      </div>
    </section>
  );
}

// Movie Card Component
function MovieCard({ movie }: { movie: Movie }) {
  const getRatingColor = (rating: number) => {
    if (rating >= 7) return '#1ed5a9';
    if (rating >= 5) return '#f5a623';
    return '#db2360';
  };

  const ratingPercent = Math.round(movie.rating * 10);

  return (
    <div className="movie-card">
      <div style={{ position: 'relative' }}>
        <img
          src={movie.poster}
          alt={movie.title}
          className="movie-poster"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://via.placeholder.com/500x750/1a1d29/ffffff?text=${encodeURIComponent(movie.title)}`;
          }}
        />
        <div
          className="movie-rating"
          style={{ borderColor: getRatingColor(movie.rating) }}
        >
          {ratingPercent}%
        </div>
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-date">{movie.releaseDate}</p>
      </div>
    </div>
  );
}

// Trending Section Component
function TrendingSection({
  movies,
  loading,
  activeTab,
  onTabChange
}: {
  movies: Movie[],
  loading: boolean,
  activeTab: 'day' | 'week',
  onTabChange: (tab: 'day' | 'week') => void
}) {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Trending</h2>
          <div className="toggle-group">
            <button
              className={`toggle-btn ${activeTab === 'day' ? 'active' : ''}`}
              onClick={() => onTabChange('day')}
            >
              Today
            </button>
            <button
              className={`toggle-btn ${activeTab === 'week' ? 'active' : ''}`}
              onClick={() => onTabChange('week')}
            >
              This Week
            </button>
          </div>
        </div>

        <div className="cards-scroll">
          {loading ? (
            [...Array(8)].map((_, i) => (
              <div key={i} className="movie-card skeleton" style={{ height: '320px', minWidth: '180px' }}></div>
            ))
          ) : movies.length > 0 ? (
            movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))
          ) : (
            <p style={{ color: 'var(--text-secondary)', padding: '40px' }}>
              No movies found. Make sure TMDB API key is configured.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

// Trailer Card Component
function TrailerCard({ trailer }: { trailer: Trailer }) {
  const handleClick = () => {
    window.open(trailer.url, '_blank');
  };

  return (
    <div className="trailer-card" onClick={handleClick}>
      <img
        src={trailer.thumbnail}
        alt={trailer.name}
        className="trailer-thumbnail"
        loading="lazy"
        onError={(e) => {
          (e.target as HTMLImageElement).src = `https://via.placeholder.com/480x270/1a1d29/ffffff?text=${encodeURIComponent(trailer.name)}`;
        }}
      />
      <div className="play-icon"></div>
      <div className="trailer-info">
        <h3 className="trailer-title">{trailer.movieTitle || trailer.name}</h3>
        <p className="trailer-subtitle">{trailer.type}</p>
      </div>
    </div>
  );
}

// Trailers Section Component
function TrailersSection({ trailers, loading }: { trailers: Trailer[], loading: boolean }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'Popular' },
    { id: 'Trailer', label: 'Trailers' },
    { id: 'Teaser', label: 'Teasers' },
  ];

  const filteredTrailers = activeCategory === 'all'
    ? trailers
    : trailers.filter(t => t.type === activeCategory);

  return (
    <section className="trailers-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Latest Trailers</h2>
          <div className="filter-tabs">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`filter-tab ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="cards-scroll">
          {loading ? (
            [...Array(5)].map((_, i) => (
              <div key={i} className="trailer-card skeleton" style={{ height: '200px', minWidth: '300px' }}></div>
            ))
          ) : filteredTrailers.length > 0 ? (
            filteredTrailers.map((trailer) => (
              <TrailerCard key={trailer.id} trailer={trailer} />
            ))
          ) : (
            <p style={{ color: 'var(--text-secondary)', padding: '40px' }}>
              No trailers available.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div>
            <div className="footer-logo">MOVIEDB</div>
            <p className="footer-desc">
              Your ultimate destination for movies, TV shows, and entertainment news.
              Powered by TMDB API.
            </p>
          </div>

          <div>
            <h4 className="footer-title">THE BASICS</h4>
            <ul className="footer-links">
              <li><Link href="/about">About MOVIEDB</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
              <li><Link href="/support">Support Forums</Link></li>
              <li><Link href="/api-docs">API</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">GET INVOLVED</h4>
            <ul className="footer-links">
              <li><Link href="/contribution">Contribution Bible</Link></li>
              <li><Link href="/apps">3rd Party Applications</Link></li>
              <li><Link href="/add-movie">Add New Movie</Link></li>
              <li><Link href="/add-show">Add New TV Show</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">COMMUNITY</h4>
            <ul className="footer-links">
              <li><Link href="/guidelines">Guidelines</Link></li>
              <li><Link href="/discussions">Discussions</Link></li>
              <li><Link href="/leaderboard">Leaderboard</Link></li>
              <li><a href="https://themoviedb.org" target="_blank" rel="noopener noreferrer">TMDB</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 MOVIEDB. Data provided by <a href="https://themoviedb.org" target="_blank" rel="noopener noreferrer" style={{ color: '#01b4e4' }}>The Movie Database (TMDB)</a></p>
        </div>
      </div>
    </footer>
  );
}

// Main Page Component
export default function HomePage() {
  const [trendingMovies, setTrendingMovies] = useState<Movie[]>([]);
  const [trailers, setTrailers] = useState<Trailer[]>([]);
  const [loading, setLoading] = useState(true);
  const [trailersLoading, setTrailersLoading] = useState(true);
  const [searchResults, setSearchResults] = useState<Movie[] | null>(null);
  const [trendingTab, setTrendingTab] = useState<'day' | 'week'>('day');

  // Fetch trending movies from TMDB
  const fetchTrending = async (timeWindow: 'day' | 'week') => {
    setLoading(true);
    try {
      const res = await fetch(`/api/tmdb?endpoint=trending&time_window=${timeWindow}&media_type=all`);

      if (!res.ok) {
        throw new Error('TMDB API failed');
      }

      const data = await res.json();

      if (data.success && data.data && data.data.length > 0) {
        setTrendingMovies(data.data);
      } else {
        // Fallback to mock data
        await fetchMockData();
      }
    } catch (error) {
      console.error('Error fetching trending:', error);
      await fetchMockData();
    } finally {
      setLoading(false);
    }
  };

  // Fetch trailers from now playing movies
  const fetchTrailers = async () => {
    setTrailersLoading(true);
    try {
      const moviesRes = await fetch('/api/tmdb?endpoint=now_playing');

      if (!moviesRes.ok) {
        throw new Error('Failed to fetch movies');
      }

      const moviesData = await moviesRes.json();

      if (moviesData.success && moviesData.data && moviesData.data.length > 0) {
        const allTrailers: Trailer[] = [];
        const moviesToCheck = moviesData.data.slice(0, 8);

        // Fetch trailers for each movie
        const trailerPromises = moviesToCheck.map(async (movie: Movie) => {
          try {
            const trailersRes = await fetch(`/api/tmdb?endpoint=movie_videos&movie_id=${movie.id}`);
            if (trailersRes.ok) {
              const trailersData = await trailersRes.json();
              if (trailersData.success && trailersData.data && trailersData.data.length > 0) {
                return trailersData.data.slice(0, 1).map((t: Trailer) => ({
                  ...t,
                  movieTitle: movie.title
                }));
              }
            }
          } catch (e) {
            console.error('Error fetching trailer for movie:', movie.id);
          }
          return [];
        });

        const results = await Promise.all(trailerPromises);
        results.forEach(movieTrailers => {
          if (movieTrailers) {
            allTrailers.push(...movieTrailers);
          }
        });

        setTrailers(allTrailers);
      }
    } catch (error) {
      console.error('Error fetching trailers:', error);
    } finally {
      setTrailersLoading(false);
    }
  };

  // Fallback mock data
  const fetchMockData = async () => {
    try {
      const res = await fetch('/api/movies?trending=today');
      const data = await res.json();
      if (data.success) {
        setTrendingMovies(data.data);
      }
    } catch (error) {
      console.error('Error fetching mock data:', error);
    }
  };

  // Handle tab change
  const handleTabChange = (tab: 'day' | 'week') => {
    setTrendingTab(tab);
    fetchTrending(tab);
  };

  // Handle search
  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults(null);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/tmdb?endpoint=search&query=${encodeURIComponent(query)}`);

      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          setSearchResults(data.data);
          return;
        }
      }

      // Fallback to mock search
      const mockRes = await fetch(`/api/movies?search=${encodeURIComponent(query)}`);
      const mockData = await mockRes.json();
      if (mockData.success) {
        setSearchResults(mockData.data);
      }
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrending(trendingTab);
    fetchTrailers();
  }, []);

  return (
    <main>
      <Navbar />
      <HeroSection onSearch={handleSearch} />

      {searchResults ? (
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Search Results ({searchResults.length})</h2>
              <button
                className="toggle-btn"
                onClick={() => setSearchResults(null)}
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  padding: '8px 16px',
                  borderRadius: '20px'
                }}
              >
                Clear Search
              </button>
            </div>
            <div className="cards-scroll">
              {loading ? (
                [...Array(6)].map((_, i) => (
                  <div key={i} className="movie-card skeleton" style={{ height: '320px', minWidth: '180px' }}></div>
                ))
              ) : searchResults.length > 0 ? (
                searchResults.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))
              ) : (
                <p style={{ color: 'var(--text-secondary)', padding: '40px 0' }}>
                  No results found. Try a different search term.
                </p>
              )}
            </div>
          </div>
        </section>
      ) : (
        <>
          <TrendingSection
            movies={trendingMovies}
            loading={loading}
            activeTab={trendingTab}
            onTabChange={handleTabChange}
          />
          <TrailersSection trailers={trailers} loading={trailersLoading} />
        </>
      )}

      <Footer />
    </main>
  );
}
