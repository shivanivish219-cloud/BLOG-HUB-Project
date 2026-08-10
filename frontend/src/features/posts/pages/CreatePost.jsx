import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getAuthors,
  getCategories,
  createPost,
} from "../../../shared/utils/api";
import { useEffect } from "react";
import "../styles/PostForm.css";

export default function CreatePost() {
  const navigate = useNavigate();
  const [authors, setAuthors] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    excerpt: "",
    author: "",
    category: "",
    tags: "",
    featuredImage: "",
    metaDescription: "",
    isPublished: false,
    isFeatured: false,
  });

  // Load authors और categories
  useEffect(() => {
    const loadData = async () => {
      try {
        const [authorsRes, categoriesRes] = await Promise.all([
          getAuthors(),
          getCategories(),
        ]);
        setAuthors(authorsRes.data || []);
        setCategories(categoriesRes.data || []);
      } catch (error) {
        console.error("Error loading data:", error);
      }
    };
    loadData();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.content.trim()) newErrors.content = "Content is required";
    if (!formData.author) newErrors.author = "Author is required";
    if (!formData.category) newErrors.category = "Category is required";

    if (formData.title.length < 5)
      newErrors.title = "Title must be at least 5 characters";
    if (formData.content.length < 10)
      newErrors.content = "Content must be at least 10 characters";

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      const postData = {
        ...formData,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag),
      };

      const response = await createPost(postData);

      if (response.success) {
        alert("✅ Post created successfully!");
        navigate("/posts");
      }
    } catch (error) {
      alert(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-post-page">
      <div className="form-container">
        <h1>✍️ Create New Post</h1>

        <form onSubmit={handleSubmit} className="post-form">
          {/* Title */}
          <div className="form-group">
            <label htmlFor="title">Post Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter post title"
              className={errors.title ? "error" : ""}
            />
            {errors.title && (
              <span className="error-message">{errors.title}</span>
            )}
          </div>

          {/* Content */}
          <div className="form-group">
            <label htmlFor="content">Content *</label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Write your post content here..."
              rows="10"
              className={errors.content ? "error" : ""}
            />
            {errors.content && (
              <span className="error-message">{errors.content}</span>
            )}
            <small>{formData.content.length} characters</small>
          </div>

          {/* Excerpt */}
          <div className="form-group">
            <label htmlFor="excerpt">Excerpt (Summary)</label>
            <textarea
              id="excerpt"
              name="excerpt"
              value={formData.excerpt}
              onChange={handleChange}
              placeholder="Short summary of the post..."
              rows="3"
            />
            <small>Leave empty to auto-generate from content</small>
          </div>

          {/* Author & Category */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="author">Author *</label>
              <select
                id="author"
                name="author"
                value={formData.author}
                onChange={handleChange}
                className={errors.author ? "error" : ""}
              >
                <option value="">-- Select Author --</option>
                {authors.map((author) => (
                  <option key={author._id} value={author._id}>
                    {author.name}
                  </option>
                ))}
              </select>
              {errors.author && (
                <span className="error-message">{errors.author}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={errors.category ? "error" : ""}
              >
                <option value="">-- Select Category --</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              {errors.category && (
                <span className="error-message">{errors.category}</span>
              )}
            </div>
          </div>

          {/* Featured Image */}
          <div className="form-group">
            <label htmlFor="featuredImage">Featured Image URL</label>
            <input
              type="url"
              id="featuredImage"
              name="featuredImage"
              value={formData.featuredImage}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          {/* Tags */}
          <div className="form-group">
            <label htmlFor="tags">Tags (comma-separated)</label>
            <input
              type="text"
              id="tags"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="react, javascript, web-dev"
            />
            <small>Separate multiple tags with commas</small>
          </div>

          {/* Meta Description */}
          <div className="form-group">
            <label htmlFor="metaDescription">Meta Description (SEO)</label>
            <input
              type="text"
              id="metaDescription"
              name="metaDescription"
              value={formData.metaDescription}
              onChange={handleChange}
              placeholder="Description for search engines"
              maxLength="160"
            />
            <small>{formData.metaDescription.length}/160 characters</small>
          </div>

          {/* Checkboxes */}
          <div className="form-row">
            <div className="form-group checkbox">
              <input
                type="checkbox"
                id="isPublished"
                name="isPublished"
                checked={formData.isPublished}
                onChange={handleChange}
              />
              <label htmlFor="isPublished">Publish Now</label>
            </div>

            <div className="form-group checkbox">
              <input
                type="checkbox"
                id="isFeatured"
                name="isFeatured"
                checked={formData.isFeatured}
                onChange={handleChange}
              />
              <label htmlFor="isFeatured">Mark as Featured</label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? "⏳ Creating..." : "✅ Create Post"}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/posts")}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
