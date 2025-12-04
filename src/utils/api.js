import axios from 'axios';

// Change this to your WordPress site URL
const API_BASE_URL = process.env.REACT_APP_WP_URL || 'http://localhost';

const api = axios.create({
  baseURL: `${API_BASE_URL}/wp-json/newjobspk/v1`,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Get all jobs
 */
export const getJobs = async (page = 1, perPage = 12, filters = {}) => {
  try {
    const params = {
      page,
      per_page: perPage,
      ...filters,
    };
    const response = await api.get('/jobs', { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching jobs:', error);
    throw error;
  }
};

/**
 * Get single job
 */
export const getJob = async (id) => {
  try {
    const response = await api.get(`/jobs/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching job:', error);
    throw error;
  }
};

/**
 * Search jobs
 */
export const searchJobs = async (query, location = '', page = 1) => {
  try {
    const params = {
      q: query,
      location,
      page,
    };
    const response = await api.get('/search', { params });
    return response.data;
  } catch (error) {
    console.error('Error searching jobs:', error);
    throw error;
  }
};

/**
 * Get categories
 */
export const getCategories = async () => {
  try {
    const response = await api.get('/categories');
    return response.data;
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};

/**
 * Get job types
 */
export const getJobTypes = async () => {
  try {
    const response = await api.get('/types');
    return response.data;
  } catch (error) {
    console.error('Error fetching job types:', error);
    throw error;
  }
};

export default api;
