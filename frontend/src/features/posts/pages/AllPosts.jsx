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
  const {
    posts,
    loading,
    error,
    pagination, // ✅ ADD
    removePost,
    fetchPosts,
  } = usePosts();

  const [currentPage, setCurrentPage] = useState(1);

  const LIMIT = 10;

  // =========================
  // LOAD POSTS
  // =========================

  useEffect(() => {
    fetchPosts({
      isPublished: "",
      page: 1,
      limit: LIMIT,
    });
  }, []);

  // =========================
  // PAGE CHANGE
  // =========================

  const handlePageChange = async (page) => {
    if (page < 1) return;

    if (pagination?.totalPages && page > pagination.totalPages) {
      return;
    }

    setCurrentPage(page);

    try {
      await fetchPosts({
        isPublished: "",
        page: page,
        limit: LIMIT,
      });

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (error) {
      console.error("Pagination error:", error);
    }
  };

  // =========================
  // DELETE POST
  // =========================

  const handleDeletePost = async (postId) => {
    try {
      await removePost(postId);

      alert("✅ Post deleted!");

      await fetchPosts({
        isPublished: "",
        page: currentPage,
        limit: LIMIT,
      });
    } catch (error) {
      alert(`❌ Error: ${error.message}`);
    }
  };

  // =========================
  // EDIT POST
  // =========================

  const handleEditPost = (postId) => {
    window.location.href = `/posts/edit/${postId}`;
  };

  // =========================
  // FILTER CHANGE
  // =========================

  const handleFilterChange = async (filters) => {
    setCurrentPage(1);

    try {
      await fetchPosts({
        ...filters,
        page: 1,
        limit: LIMIT,
      });
    } catch (error) {
      console.error("Filter error:", error);
    }
  };

  // =========================
  // CLEAR FILTER
  // =========================

  const handleClearFilters = async () => {
    setCurrentPage(1);

    try {
      await fetchPosts({
        isPublished: "",
        page: 1,
        limit: LIMIT,
      });
    } catch (error) {
      console.error("Clear filters error:", error);
    }
  };

  // =========================
  // PAGINATION DATA
  // =========================

  const totalPages = pagination?.totalPages || 1;

  const totalPosts = pagination?.totalPosts || posts.length;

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
          {/* =========================
              LOADING
          ========================= */}

          {loading && (
            <div className="loading-state">
              <div className="spinner"></div>

              <p>⏳ Loading posts...</p>
            </div>
          )}

          {/* =========================
              ERROR
          ========================= */}

          {error && (
            <div className="error-state">
              <p>❌ {error}</p>

              <button onClick={handleClearFilters} className="btn btn-retry">
                Retry
              </button>
            </div>
          )}

          {/* =========================
              EMPTY
          ========================= */}

          {!loading && posts && posts.length === 0 && !error && (
            <div className="empty-state">
              <h2>📭 No posts found</h2>

              <p>Start by creating your first post!</p>

              <a href="/posts/create" className="btn btn-create">
                ✍️ Create First Post
              </a>
            </div>
          )}

          {/* =========================
              POSTS
          ========================= */}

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

              {/* =========================
                    PAGINATION
                ========================= */}

              <div className="pagination">
                {/* PREVIOUS */}

                <button
                  className="pagination-btn"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1 || loading}
                >
                  ← Previous
                </button>

                {/* PAGE NUMBER GROUP */}

                {(() => {
                  const pagesPerGroup = 10;

                  // Current page kis group me hai?
                  const currentGroup = Math.floor(
                    (currentPage - 1) / pagesPerGroup,
                  );

                  // Group ka first page
                  const startPage = currentGroup * pagesPerGroup + 1;

                  // Group ka last page
                  const endPage = Math.min(
                    startPage + pagesPerGroup - 1,
                    totalPages,
                  );

                  return (
                    <>
                      {/* PREVIOUS PAGE GROUP */}

                      {startPage > 1 && (
                        <button
                          className="pagination-btn pagination-arrow"
                          onClick={() => handlePageChange(startPage - 1)}
                          disabled={loading}
                        >
                          ←
                        </button>
                      )}

                      {/* PAGE NUMBERS */}

                      {Array.from(
                        {
                          length: endPage - startPage + 1,
                        },
                        (_, index) => startPage + index,
                      ).map((page) => (
                        <button
                          key={page}
                          className={`pagination-btn ${
                            currentPage === page ? "active" : ""
                          }`}
                          onClick={() => handlePageChange(page)}
                          disabled={loading}
                        >
                          {page}
                        </button>
                      ))}

                      {/* NEXT PAGE GROUP */}

                      {endPage < totalPages && (
                        <button
                          className="pagination-btn pagination-arrow"
                          onClick={() => handlePageChange(endPage + 1)}
                          disabled={loading}
                        >
                          →
                        </button>
                      )}
                    </>
                  );
                })()}

                {/* NEXT */}

                <button
                  className="pagination-btn"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages || loading}
                >
                  Next →
                </button>
              </div>

              {/* =========================
                    PAGINATION INFO
                ========================= */}

              <div className="posts-footer">
                <p className="post-count">
                  📊 Page {currentPage} of {totalPages}
                  {" | "}
                  Showing {posts.length} posts
                  {" | "}
                  Total posts: {totalPosts}
                </p>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
