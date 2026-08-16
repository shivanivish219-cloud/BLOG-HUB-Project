import { Link } from "react-router-dom";
import FavouriteButton from "../../favourites/components/FavouriteButton";

export default function PostCard({ post, onDelete, onEdit }) {
  const formatDate = (dateString) => {
    const options = {
      year: "numeric",
      month: "short",
      day: "numeric",
    };

    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  const truncateText = (text, maxLength = 150) => {
    if (text.length > maxLength) {
      return text.substring(0, maxLength) + "...";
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
        {/* ACTION ICONS */}
        <div className="post-card-actions">
          {/* READ */}

          <Link
            to={`/posts/${post._id}`}
            className="post-action-icon read-icon"
            title="Read post"
            aria-label="Read post"
          >
            👁️
          </Link>
          {/* FAVOURITE */}
          <FavouriteButton postId={post._id} />

          {/* EDIT */}
          {onEdit && (
            <button
              onClick={() => onEdit(post._id)}
              className="post-action-icon edit-icon"
              title="Edit post"
              aria-label="Edit post"
            >
              ✏️
            </button>
          )}

          {/* DELETE */}
          {onDelete && (
            <button
              onClick={() => {
                if (window.confirm("Delete this post?")) {
                  onDelete(post._id);
                }
              }}
              className="post-action-icon delete-icon"
              title="Delete post"
              aria-label="Delete post"
            >
              🗑️
            </button>
          )}
        </div>

        {/* CATEGORY */}
        {post.category && (
          <div
            className="post-category-badge"
            style={{ backgroundColor: post.category.color }}
          >
            {post.category.name}
          </div>
        )}

        {/* TITLE */}
        <Link to={`/posts/${post._id}`} className="post-card-title">
          <h3>{post.title}</h3>
        </Link>

        {/* EXCERPT */}
        <p className="post-card-excerpt">
          {truncateText(post.excerpt || post.content)}
        </p>

        {/* META */}
        <div className="post-card-meta">
          {post.author && (
            <span className="author-name">
              By <strong>{post.author.name}</strong>
            </span>
          )}

          <span className="publish-date">{formatDate(post.createdAt)}</span>

          <span className="view-count">👁️ {post.views} views</span>
        </div>

        {/* TAGS */}
        {post.tags && post.tags.length > 0 && (
          <div className="post-tags">
            {post.tags.slice(0, 3).map((tag, idx) => (
              <span key={idx} className="tag">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
