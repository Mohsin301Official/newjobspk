import React from 'react';
import { Link } from 'react-router-dom';

function JobCard({ job }) {
  return (
    <article className="job-card">
      <div className="job-card-header">
        <h3 className="job-title">{job.title}</h3>
        <p className="job-company">
          {job.company}
          {job.location && ` • ${job.location}`}
        </p>
      </div>

      <div className="job-meta">
        <span>{job.types && job.types.length > 0 ? job.types[0] : 'Full-time'}</span>
        {job.salary && <span>{job.salary}</span>}
      </div>

      <p className="job-description">
        {job.excerpt || job.description.substring(0, 100) + '...'}
      </p>

      <div className="job-footer">
        {job.salary && <span className="job-salary">{job.salary}</span>}
        <Link to={`/jobs/${job.id}`} className="view-job-btn">
          View Details
        </Link>
      </div>
    </article>
  );
}

export default JobCard;
