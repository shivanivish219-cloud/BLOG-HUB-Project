
import { Link } from 'react-router-dom';

export default function PostCard({ post, onDelete, onEdit }) {
  
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const truncateText = (text, maxLength = 150) => {
    if (text.length > maxLength) {
      return text.substring(0, maxLength) + '...';
    }
    return text;
  };

  return (
    <div className="post-card">
      {post.featuredImage && (
        <div className="post-card-image">
          <img src={post.featuredImage} alt={post.title} />
        </div>
      )}

      <div className="post-card-content">
        
        {post.category && (
          <div className="post-category-badge" style={{ backgroundColor: post.category.color }}>
            {post.category.name}
          </div>
        )}

        <Link to={`/posts/${post._id}`} className="post-card-title">
          <h3>{post.title}</h3>
        </Link>

        <p className="post-card-excerpt">
          {truncateText(post.excerpt || post.content)}
        </p>

        <div className="post-card-meta">
          {post.author && (
            <span className="author-name">
              By <strong>{post.author.name}</strong>
            </span>
          )}

          <span className="publish-date">
            {formatDate(post.createdAt)}
          </span>

          <span className="view-count">
            👁️ {post.views} views
          </span>
        </div>

        {post.tags && post.tags.length > 0 && (
          <div className="post-tags">
            {post.tags.slice(0, 3).map((tag, idx) => (
              <span key={idx} className="tag">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="post-card-actions">
          <Link to={`/posts/${post._id}`} className="btn btn-read">
            Read →
          </Link>

          {onEdit && (
            <button onClick={() => onEdit(post._id)} className="btn btn-edit">
              Edit
            </button>
          )}

          {onDelete && (
            <button 
              onClick={() => {
                if (window.confirm('Delete this post?')) {
                  onDelete(post._id);
                }
              }}
              className="btn btn-delete"
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
