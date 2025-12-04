import React, { useState, useEffect } from 'react';
import JobCard from '../components/JobCard';
import { getJobs, searchJobs } from '../utils/api';

function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchJobs();
  }, [page]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const data = await getJobs(page, 12);
      setJobs(data.data || []);
      setTotalPages(data.pages || 1);
      setError(null);
    } catch (err) {
      setError('Failed to load jobs. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery && !locationQuery) {
      fetchJobs();
      return;
    }

    try {
      setLoading(true);
      const data = await searchJobs(searchQuery, locationQuery, 1);
      setJobs(data.data || []);
      setTotalPages(data.pages || 1);
      setPage(1);
      setError(null);
    } catch (err) {
      setError('Search failed. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            🚀 #1 Job Portal in Pakistan
          </div>

          <h1 className="hero-title">
            Find Your <span className="gradient-text">Dream Job</span>
            <br/>
            in Pakistan
          </h1>

          <p className="hero-subtitle">
            Discover thousands of job opportunities from top companies across Pakistan.
            <span className="urdu-text">پاکستان میں اپنی پسندیدہ نوکری تلاش کریں</span>
          </p>

          {/* Search Box */}
          <div className="search-box">
            <form onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Job title, keywords, or company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <input
                type="text"
                placeholder="City or Location"
                value={locationQuery}
                onChange={(e) => setLocationQuery(e.target.value)}
              />
              <button type="submit">Search</button>
            </form>
          </div>

          {/* Popular Searches */}
          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <span style={{ fontWeight: 500, color: '#666666' }}>Popular Searches:</span>
            {['Data Entry', 'Graphic Design', 'Content Writer', 'Remote', 'Karachi'].map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  setSearchQuery(tag);
                  setPage(1);
                }}
                style={{
                  display: 'inline-block',
                  background: 'rgba(255, 255, 255, 0.5)',
                  padding: '0.5rem 1.5rem',
                  margin: '0 0.5rem',
                  borderRadius: '50px',
                  border: '1px solid rgba(255, 255, 255, 0.6)',
                  color: '#666666',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Jobs Section */}
      <section className="jobs-section">
        <div className="section-header">
          <div>
            <h2>Latest Opportunities</h2>
            <p>Explore the most recent job openings updated daily.</p>
          </div>
        </div>

        {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

        {loading ? (
          <p style={{ textAlign: 'center', padding: '3rem' }}>Loading jobs...</p>
        ) : jobs.length > 0 ? (
          <>
            <div className="jobs-grid">
              {jobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  style={{
                    padding: '0.5rem 1rem',
                    marginRight: '0.5rem',
                    cursor: page === 1 ? 'not-allowed' : 'pointer',
                  }}
                >
                  Previous
                </button>
                <span style={{ margin: '0 1rem' }}>
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  style={{
                    padding: '0.5rem 1rem',
                    marginLeft: '0.5rem',
                    cursor: page === totalPages ? 'not-allowed' : 'pointer',
                  }}
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <p style={{ textAlign: 'center', padding: '3rem' }}>No jobs found. Try adjusting your search criteria.</p>
        )}
      </section>
    </div>
  );
}

export default Home;
