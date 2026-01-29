import { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const API_URL = 'https://api.unsplash.com/search/photos';
  const IMAGES_PER_PAGE = 24;

  const [query, setQuery] = useState('workspace');
  const [images, setImages] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);

  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!query) return;

    const fetchImages = async () => {
      setLoading(true);
      try {
        const { data } = await axios.get(
          `${API_URL}?query=${query}&page=${currentPage}&per_page=${IMAGES_PER_PAGE}`,
          {
            headers: {
              Authorization: `Client-ID ${import.meta.env.VITE_API_KEY}`,
            },
          }
        );

        setImages((prev) =>
          currentPage === 1 ? data.results : [...prev, ...data.results]
        );
        setTotalResults(data.total);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, [query, currentPage]);

  const handleSearch = () => {
    setCurrentPage(1);
    setImages([]);
  };

  const loadMore = () => {
    setCurrentPage((prev) => prev + 1);
  };

  const moods = [
    'Workspace',
    'Minimal',
    'Office',
    'Desk setup',
    'Technology',
    'Urban',
    'Green nature',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b1220] to-[#020617] text-white">
      <div className="max-w-7xl mx-auto px-8 py-14 space-y-12">
        <div className="space-y-6">
          <h1 className="text-4xl font-semibold">
            Find the mood. Build the board.
          </h1>
          <p className="text-gray-400 max-w-xl">
            Explore premium images with a clean, modern aesthetic. Powered by Unsplash.
          </p>

          <div className="flex gap-4">
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search images..."
              className="flex-1 bg-[#020617] border border-gray-700 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button
              onClick={handleSearch}
              className="px-8 rounded-2xl bg-black` text-black font-medium hover:bg-emerald-400 transition"
            >
              Search
            </button>
          </div>
          <div className="flex flex-wrap gap-3">
            {moods.map((mood) => (
              <button
                key={mood}
                onClick={() => {
                  setQuery(mood);
                  setCurrentPage(1);
                  setImages([]);
                }}
                className="px-4 py-2 rounded-full border border-gray-700 text-sm text-gray-300 hover:bg-gray-800"
              >
                {mood}
              </button>
            ))}
          </div>
        </div>

        {images.length > 0 ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
              {images.map((image) => (
                <div
                  key={image.id}
                  className="overflow-hidden rounded-2xl bg-[#020617]"
                >
                  <img
                    src={image.urls.small}
                    alt={image.alt_description}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>

            {images.length < totalResults && (
              <div className="flex justify-center mt-14">
                <button
                  onClick={loadMore}
                  className="px-8 py-4 border border-gray-700 rounded-xl text-gray-300 hover:bg-gray-800"
                >
                  {loading ? 'Loading...' : 'Load More'}
                </button>
              </div>
            )}
          </>
        ) : (
          !loading && (
            <div className="text-center text-gray-500">
              No Images Found
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default App;
