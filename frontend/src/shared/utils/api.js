import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  withCredentials: true
});

apiClient.interceptors.request.use(
  (config) => {
    console.log(`📤 Request: ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ Request error:', error);
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => {
    console.log(`📥 Response: ${response.status}`);
    return response.data;
  },
  (error) => {
    console.error('❌ API Error:', error.response?.data || error.message);
    const errorMessage = error.response?.data?.message || error.message || 'Something went wrong';
    return Promise.reject(new Error(errorMessage));
  }
);

// Posts API
export const getPosts = (params = {}) => {
  return apiClient.get('/posts', { params });
};

export const getPostById = (postId) => {
  return apiClient.get(`/posts/${postId}`);
};

export const createPost = (postData) => {
  return apiClient.post('/posts', postData);
};

export const updatePost = (postId, updateData) => {
  return apiClient.put(`/posts/${postId}`, updateData);
};

export const deletePost = (postId) => {
  return apiClient.delete(`/posts/${postId}`);
};

// Authors API
export const getAuthors = () => {
  return apiClient.get('/authors');
};

export const createAuthor = (authorData) => {
  return apiClient.post('/authors', authorData);
};

// Categories API
export const getCategories = () => {
  return apiClient.get('/categories');
};

export const createCategory = (categoryData) => {
  return apiClient.post('/categories', categoryData);
};

// Comments API
export const getComments = (postId) => {
  return apiClient.get(`/comments/post/${postId}`);
};

export const createComment = (commentData) => {
  return apiClient.post('/comments', commentData);
};

export default apiClient;
