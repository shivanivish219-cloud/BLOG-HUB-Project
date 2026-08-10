// import { useState } from "react";
// import { usePosts } from "../hooks/usePosts";
// import PostCard from "../components/PostCard";
// import PostFilter from "../components/PostFilter";

// export default function AllPosts() {
//   const { posts, loading, error, removePost, fetchPosts } = usePosts();
//   const [currentPage, setCurrentPage] = useState(1);

//   const handleDeletePost = async (postId) => {
//     try {
//       await removePost(postId);
//       alert("Post deleted!");
//     } catch (error) {
//       alert(`Error: ${error.message}`);
//     }
//   };

//   const handleEditPost = (postId) => {
//     window.location.href = `/posts/edit/${postId}`;
//   };

//   return (
//     <div className="all-posts-page">
//       <div className="page-header">
//         <h1>📚 Blog Posts</h1>
//         <p>Explore all our articles</p>
//       </div>

//       <div className="posts-container">
//         <aside className="posts-sidebar">
//           <PostFilter
//             onFiltersChange={fetchPosts}
//             onClearFilters={() => fetchPosts()}
//           />
//         </aside>

//         <main className="posts-main">
//           {loading && (
//             <div className="loading-state">
//               <p>Loading posts...</p>
//             </div>
//           )}

//           {error && (
//             <div className="error-state">
//               <p>❌ {error}</p>
//             </div>
//           )}

//           {!loading && posts.length === 0 && (
//             <div className="empty-state">
//               <h2>No posts found</h2>
//             </div>
//           )}

//           {!loading && posts.length > 0 && (
//             <div className="posts-grid">
//               {posts.map((post) => (
//                 <PostCard
//                   key={post._id}
//                   post={post}
//                   onDelete={handleDeletePost}
//                   onEdit={handleEditPost}
//                 />
//               ))}
//             </div>
//           )}
//         </main>
//       </div>
//     </div>
//   );
// }

// frontend/src/features/posts/pages/AllPosts.jsx
import { useState, useEffect } from "react";
import { usePosts } from "../hooks/usePosts";
import PostCard from "../components/PostCard";
import PostFilter from "../components/PostFilter";
import "../styles/AllPosts.css";

export default function AllPosts() {
  const { posts, loading, error, removePost, fetchPosts } = usePosts();
  const [currentPage, setCurrentPage] = useState(1);

  // Load all posts on mount (no filters)
  useEffect(() => {
    fetchPosts({
      isPublished: "", // Empty string = show all (published + drafts)
      page: 1,
      limit: 10,
    });
  }, []);

  const handleDeletePost = async (postId) => {
    try {
      await removePost(postId);
      alert("✅ Post deleted!");
      // Reload posts after delete
      fetchPosts({
        isPublished: "",
        page: currentPage,
        limit: 10,
      });
    } catch (error) {
      alert(`❌ Error: ${error.message}`);
    }
  };

  const handleEditPost = (postId) => {
    window.location.href = `/posts/edit/${postId}`;
  };

  const handleFilterChange = async (filters) => {
    setCurrentPage(1);
    try {
      await fetchPosts({
        ...filters,
        page: 1,
        limit: 10,
      });
    } catch (error) {
      console.error("Filter error:", error);
    }
  };

  const handleClearFilters = async () => {
    setCurrentPage(1);
    try {
      await fetchPosts({
        isPublished: "",
        page: 1,
        limit: 10,
      });
    } catch (error) {
      console.error("Clear filters error:", error);
    }
  };

  return (
    <div className="all-posts-page">
      <div className="page-header">
        <h1>📚 Blog Posts</h1>
        <p>Explore all our articles</p>
      </div>

      <div className="posts-container">
        <aside className="posts-sidebar">
          <PostFilter
            onFiltersChange={handleFilterChange}
            onClearFilters={handleClearFilters}
          />
        </aside>

        <main className="posts-main">
          {loading && (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>⏳ Loading posts...</p>
            </div>
          )}

          {error && (
            <div className="error-state">
              <p>❌ {error}</p>
              <button
                onClick={() => handleClearFilters()}
                className="btn btn-retry"
              >
                Retry
              </button>
            </div>
          )}

          {!loading && posts && posts.length === 0 && !error && (
            <div className="empty-state">
              <h2>📭 No posts found</h2>
              <p>Start by creating your first post!</p>
              <a href="/posts/create" className="btn btn-create">
                ✍️ Create First Post
              </a>
            </div>
          )}

          {!loading && posts && posts.length > 0 && (
            <>
              <div className="posts-grid">
                {posts.map((post) => (
                  <PostCard
                    key={post._id}
                    post={post}
                    onDelete={handleDeletePost}
                    onEdit={handleEditPost}
                  />
                ))}
              </div>

              <div className="posts-footer">
                <p className="post-count">📊 Showing {posts.length} posts</p>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
