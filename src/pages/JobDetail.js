import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getJob } from '../utils/api';

function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchJob();
  }, [id]);

  const fetchJob = async () => {
    try {
      setLoading(true);
      const data = await getJob(id);
      setJob(data.data);
      setError(null);
    } catch (err) {
      setError('Failed to load job details.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '3rem' }}>Loading...</div>;
  }

  if (error || !job) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <h2>{error || 'Job not found'}</h2>
        <button onClick={() => navigate('/')} style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}>
          Back to Jobs
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <button
        onClick={() => navigate('/')}
        style={{
          padding: '0.5rem 1rem',
          marginBottom: '2rem',
          background: '#FF7F50',
          color: 'white',
          border: 'none',
          borderRadius: '0.5rem',
          cursor: 'pointer',
        }}
      >
        ← Back to Jobs
      </button>

      {job.featured_image && (
        <img
          src={job.featured_image}
          alt={job.title}
          style={{
            width: '100%',
            height: '300px',
            objectFit: 'cover',
            borderRadius: '1rem',
            marginBottom: '2rem',
          }}
        />
      )}

      <h1>{job.title}</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {job.company && (
          <div style={{ background: '#FFF0F5', padding: '1rem', borderRadius: '0.5rem' }}>
            <strong>Company:</strong> {job.company}
          </div>
        )}
        {job.location && (
          <div style={{ background: '#FFF0F5', padding: '1rem', borderRadius: '0.5rem' }}>
            <strong>Location:</strong> {job.location}
          </div>
        )}
        {job.salary && (
          <div style={{ background: '#FFF0F5', padding: '1rem', borderRadius: '0.5rem' }}>
            <strong>Salary:</strong> {job.salary}
          </div>
        )}
        {job.experience && (
          <div style={{ background: '#FFF0F5', padding: '1rem', borderRadius: '0.5rem' }}>
            <strong>Experience:</strong> {job.experience}
          </div>
        )}
      </div>

      {job.types && job.types.length > 0 && (
        <div style={{ marginBottom: '2rem' }}>
          <strong>Job Type:</strong> {job.types.join(', ')}
        </div>
      )}

      {job.categories && job.categories.length > 0 && (
        <div style={{ marginBottom: '2rem' }}>
          <strong>Categories:</strong> {job.categories.join(', ')}
        </div>
      )}

      <div style={{ marginBottom: '2rem' }}>
        <h2>Job Description</h2>
        <div dangerouslySetInnerHTML={{ __html: job.description }} />
      </div>

      {job.description_urdu && (
        <div style={{ marginBottom: '2rem' }}>
          <h2>نوکری کی تفصیل</h2>
          <div className="urdu-text">{job.description_urdu}</div>
        </div>
      )}

      <div style={{ background: '#FF7F50', color: 'white', padding: '2rem', borderRadius: '1rem', textAlign: 'center' }}>
        <h3>Ready to Apply?</h3>
        {job.application_email ? (
          <a
            href={`mailto:${job.application_email}?subject=Application for ${job.title}`}
            style={{
              display: 'inline-block',
              background: 'white',
              color: '#FF7F50',
              padding: '1rem 2rem',
              borderRadius: '0.5rem',
              marginTop: '1rem',
              textDecoration: 'none',
              fontWeight: 'bold',
            }}
          >
            Apply Now
          </a>
        ) : (
          <p>Contact the company for more information.</p>
        )}
      </div>
    </div>
  );
}

export default JobDetail;
