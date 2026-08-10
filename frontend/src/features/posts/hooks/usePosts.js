
import { useState, useEffect } from 'react';
import { getPosts, createPost, updatePost, deletePost } from '../../../shared/utils/api';

export const usePosts = (initialFilters = {}) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState(null);

  const fetchPosts = async (filterParams = initialFilters) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await getPosts(filterParams);
      
      if (response.success) {
        setPosts(response.data);
        if (response.pagination) {
          setPagination(response.pagination);
        }
      } else {
        setError('Failed to fetch posts');
      }
    } catch (err) {
      setError(err.message);
      console.error('Error fetching posts:', err);
    } finally {
      setLoading(false);
    }
  };

  const addPost = async (postData) => {
    setError(null);
    
    try {
      const response = await createPost(postData);
      
      if (response.success) {
        setPosts([response.data, ...posts]);
        return response.data;
      }
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const editPost = async (postId, updateData) => {
    setError(null);
    
    try {
      const response = await updatePost(postId, updateData);
      
      if (response.success) {
        setPosts(posts.map(post =>
          post._id === postId ? response.data : post
        ));
        return response.data;
      }
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const removePost = async (postId) => {
    setError(null);
    
    try {
      const response = await deletePost(postId);
      
      if (response.success) {
        setPosts(posts.filter(post => post._id !== postId));
        return true;
      }
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return {
    posts,
    loading,
    error,
    pagination,
    fetchPosts,
    addPost,
    editPost,
    removePost
  };
};
