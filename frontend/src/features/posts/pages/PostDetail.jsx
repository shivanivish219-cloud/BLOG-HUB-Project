// import { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { getPostById, deletePost } from "../../../shared/utils/api";
// import "../styles/PostDetail.css";

// export default function PostDetail() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [post, setPost] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const loadPost = async () => {
//       try {
//         setLoading(true);

//         const response = await getPostById(id);

//         if (response.success) {
//           setPost(response.data);
//         } else {
//           setError("Post not found");
//         }
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadPost();
//   }, [id]);

//   const handleDelete = async () => {
//     if (window.confirm("Are you sure you want to delete this post?")) {
//       try {
//         const response = await deletePost(id);

//         if (response.success) {
//           alert("✅ Post deleted successfully!");
//           navigate("/posts");
//         }
//       } catch (error) {
//         alert(`❌ Error: ${error.message}`);
//       }
//     }
//   };

//   const formatDate = (dateString) => {
//     if (!dateString) return "";

//     const options = {
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     };

//     return new Date(dateString).toLocaleDateString("en-US", options);
//   };

//   // Loading
//   if (loading) {
//     return (
//       <div className="post-detail-page">
//         <div className="loading">⏳ Loading post...</div>
//       </div>
//     );
//   }

//   // Error
//   if (error || !post) {
//     return (
//       <div className="post-detail-page">
//         <div className="error-message">❌ {error || "Post not found"}</div>

//         <button onClick={() => navigate("/posts")} className="btn">
//           ← Back to Posts
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="post-detail-page">
//       <button onClick={() => navigate("/posts")} className="back-btn">
//         ← Back to Posts
//       </button>

//       <article className="post-detail">
//         {/* Featured Image */}
//         {post.featuredImage && (
//           <div className="featured-image">
//             <img src={post.featuredImage} alt={post.title} />
//           </div>
//         )}

//         {/* Category Badge */}
//         {post.category && (
//           <div
//             className="category-badge"
//             style={{
//               backgroundColor: post.category.color || "#3498db",
//             }}
//           >
//             {post.category.name}
//           </div>
//         )}

//         {/* Title */}
//         <h1 className="post-title">{post.title}</h1>

//         {/* Meta Info */}
//         <div className="post-meta">
//           {post.author && (
//             <span className="author">
//               ✍️ By <strong>{post.author.name}</strong>
//             </span>
//           )}

//           <span className="date">📅 {formatDate(post.createdAt)}</span>

//           <span className="views">👁️ {post.views || 0} views</span>

//           {post.isPublished && (
//             <span className="status published">✅ Published</span>
//           )}

//           {post.isFeatured && (
//             <span className="status featured">⭐ Featured</span>
//           )}
//         </div>

//         {/* Tags */}
//         {post.tags && post.tags.length > 0 && (
//           <div className="tags">
//             {post.tags.map((tag, idx) => (
//               <span key={idx} className="tag">
//                 #{tag}
//               </span>
//             ))}
//           </div>
//         )}

//         {/* Content */}
//         <div className="post-content">
//           {post.content &&
//             post.content
//               .split("\n")
//               .map((paragraph, idx) => <p key={idx}>{paragraph}</p>)}
//         </div>

//         {/* Meta Description */}
//         {post.metaDescription && (
//           <div className="post-meta-description">
//             <strong>Description:</strong> {post.metaDescription}
//           </div>
//         )}

//         {/* Action Buttons */}
//         <div className="post-actions">
//           <button
//             onClick={() => navigate(`/posts/edit/${post._id}`)}
//             className="btn btn-edit"
//           >
//             ✏️ Edit Post
//           </button>

//           <button onClick={handleDelete} className="btn btn-delete">
//             🗑️ Delete Post
//           </button>
//         </div>
//       </article>
//     </div>
//   );
// }

// frontend/src/features/posts/pages/PostDetail.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPostById, deletePost } from "../../../shared/utils/api";
import "../styles/PostDetail.css";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadPost = async () => {
      try {
        setLoading(true);
        setError(null);

        console.log("Loading post with ID:", id);

        const response = await getPostById(id);

        console.log("Post response:", response);

        if (response && response.data) {
          setPost(response.data);
          setError(null);
        } else if (response && response.success === false) {
          setError(response.message || "Failed to load post");
        } else {
          setError("Unexpected response format");
        }
      } catch (err) {
        console.error("Error loading post:", err);
        setError(err.message || "Error loading post");
        setPost(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadPost();
    }
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        const response = await deletePost(id);
        if (response.success) {
          alert("✅ Post deleted successfully!");
          navigate("/posts");
        } else {
          alert(`❌ Error: ${response.message}`);
        }
      } catch (error) {
        alert(`❌ Error: ${error.message}`);
      }
    }
  };

  const formatDate = (dateString) => {
    const options = {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  if (loading) {
    return (
      <div className="post-detail-page">
        <div className="loading">
          <div className="spinner"></div>
          <p>⏳ Loading post...</p>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="post-detail-page">
        <div className="error">
          <p>❌ {error || "Post not found"}</p>
          <button
            onClick={() => navigate("/posts")}
            className="btn btn-secondary"
          >
            ← Back to Posts
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="post-detail-page">
      <button onClick={() => navigate("/posts")} className="back-btn">
        ← Back to Posts
      </button>

      <article className="post-detail">
        {/* Featured Image */}
        {post.featuredImage && (
          <div className="featured-image">
            <img src={post.featuredImage} alt={post.title} />
          </div>
        )}

        {/* Category Badge */}
        {post.category && (
          <div
            className="category-badge"
            style={{ backgroundColor: post.category.color || "#3498db" }}
          >
            {post.category.name}
          </div>
        )}

        {/* Title */}
        <h1 className="post-title">{post.title}</h1>

        {/* Meta Info */}
        <div className="post-meta">
          {post.author && (
            <span className="author">
              ✍️ By <strong>{post.author.name}</strong>
            </span>
          )}

          <span className="date">📅 {formatDate(post.createdAt)}</span>

          <span className="views">👁️ {post.views} views</span>

          {post.isPublished && (
            <span className="status published">✅ Published</span>
          )}

          {post.isFeatured && (
            <span className="status featured">⭐ Featured</span>
          )}
        </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="tags">
            {post.tags.map((tag, idx) => (
              <span key={idx} className="tag">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Content */}
        <div className="post-content">
          {post.content
            .split("\n")
            .map(
              (paragraph, idx) =>
                paragraph.trim() && <p key={idx}>{paragraph}</p>,
            )}
        </div>

        {/* Meta Description */}
        {post.metaDescription && (
          <div className="post-meta-description">
            <strong>Description:</strong> {post.metaDescription}
          </div>
        )}

        {/* Action Buttons */}
        <div className="post-actions">
          <button
            onClick={() => navigate(`/posts/edit/${post._id}`)}
            className="btn btn-edit"
          >
            ✏️ Edit Post
          </button>

          <button onClick={handleDelete} className="btn btn-delete">
            🗑️ Delete Post
          </button>
        </div>
      </article>
    </div>
  );
}
