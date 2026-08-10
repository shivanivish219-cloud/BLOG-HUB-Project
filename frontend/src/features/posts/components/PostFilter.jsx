
import { useState, useEffect } from 'react';
import { getCategories, getAuthors } from '../../../shared/utils/api';

export default function PostFilter({ onFiltersChange, onClearFilters }) {
  
  const [categories, setCategories] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    author: '',
    isPublished: 'true'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [categoriesRes, authorsRes] = await Promise.all([
          getCategories(),
          getAuthors()
        ]);
        
        setCategories(categoriesRes.data || []);
        setAuthors(authorsRes.data || []);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const updatedFilters = {
      ...filters,
      [name]: value
    };
    
    setFilters(updatedFilters);
    onFiltersChange(updatedFilters);
  };

  const handleClearAll = () => {
    const clearedFilters = {
      search: '',
      category: '',
      author: '',
      isPublished: 'true'
    };
    
    setFilters(clearedFilters);
    onClearFilters?.();
  };

  if (loading) {
    return <div>Loading filters...</div>;
  }

  return (
    <div className="post-filter">
      <h3>Filter Posts</h3>

      <div className="filter-group">
        <div className="filter-item">
          <label htmlFor="search">Search</label>
          <input
            type="text"
            id="search"
            name="search"
            value={filters.search}
            onChange={handleFilterChange}
            placeholder="Search posts..."
          />
        </div>

        <div className="filter-item">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat._id} value={cat.slug || cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-item">
          <label htmlFor="author">Author</label>
          <select
            id="author"
            name="author"
            value={filters.author}
            onChange={handleFilterChange}
          >
            <option value="">All Authors</option>
            {authors.map(author => (
              <option key={author._id} value={author.name}>
                {author.name}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-item">
          <label htmlFor="isPublished">Status</label>
          <select
            id="isPublished"
            name="isPublished"
            value={filters.isPublished}
            onChange={handleFilterChange}
          >
            <option value="true">Published</option>
            <option value="false">Drafts</option>
            <option value="">All</option>
          </select>
        </div>
      </div>

      <button onClick={handleClearAll} className="btn btn-clear">
        Clear All
      </button>
    </div>
  );
}
