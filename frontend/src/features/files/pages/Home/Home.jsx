import { useEffect, useMemo, useState } from "react";
import {
  getPosts,
  getMyFiles,
  getAuthors,
  getCategories,
} from "../../../../shared/utils/api";

import "./Home.css";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [files, setFiles] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  // =========================================
  // LOAD DASHBOARD DATA
  // =========================================

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setLoading(true);

        const requests = [getPosts(), getAuthors(), getCategories()];

        if (token) {
          requests.push(getMyFiles(token));
        }

        const results = await Promise.allSettled(requests);

        // POSTS
        if (results[0]?.status === "fulfilled") {
          const data = results[0].value;

          if (Array.isArray(data)) {
            setPosts(data);
          } else if (Array.isArray(data?.posts)) {
            setPosts(data.posts);
          } else if (Array.isArray(data?.data)) {
            setPosts(data.data);
          }
        }

        // AUTHORS
        if (results[1]?.status === "fulfilled") {
          const data = results[1].value;

          if (Array.isArray(data)) {
            setAuthors(data);
          } else if (Array.isArray(data?.authors)) {
            setAuthors(data.authors);
          } else if (Array.isArray(data?.data)) {
            setAuthors(data.data);
          }
        }

        // CATEGORIES
        if (results[2]?.status === "fulfilled") {
          const data = results[2].value;

          if (Array.isArray(data)) {
            setCategories(data);
          } else if (Array.isArray(data?.categories)) {
            setCategories(data.categories);
          } else if (Array.isArray(data?.data)) {
            setCategories(data.data);
          }
        }

        // FILES
        if (token && results[3]?.status === "fulfilled") {
          const data = results[3].value;

          if (Array.isArray(data)) {
            setFiles(data);
          } else if (Array.isArray(data?.files)) {
            setFiles(data.files);
          } else if (Array.isArray(data?.data)) {
            setFiles(data.data);
          }
        }
      } catch (error) {
        console.error("Dashboard error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [token]);

  // =========================================
  // HELPERS
  // =========================================

  const getPostId = (post) => {
    return post?._id || post?.id;
  };

  const getPostTitle = (post) => {
    return post?.title || post?.name || post?.headline || "Untitled Post";
  };

  const getAuthorName = (post) => {
    if (typeof post?.author === "string") {
      return post.author;
    }

    return (
      post?.author?.name ||
      post?.author?.username ||
      post?.author?.email ||
      post?.authorName ||
      "Unknown author"
    );
  };

  const getCategoryName = (post) => {
    if (typeof post?.category === "string") {
      return post.category;
    }

    return (
      post?.category?.name ||
      post?.category?.title ||
      post?.categoryName ||
      "Uncategorized"
    );
  };

  const getPostStatus = (post) => {
    const status =
      post?.status || (post?.published === true ? "published" : "draft");

    return String(status).toLowerCase();
  };

  const getPostDate = (post) => {
    const date = post?.createdAt || post?.updatedAt || post?.publishedAt;

    if (!date) {
      return "Recently";
    }

    try {
      return new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return "Recently";
    }
  };

  const getPostImage = (post) => {
    return (
      post?.image ||
      post?.imageUrl ||
      post?.thumbnail ||
      post?.coverImage ||
      post?.featuredImage ||
      null
    );
  };

  const getFileName = (file) => {
    return file?.filename || file?.fileName || file?.name || "Unnamed file";
  };

  const isImage = (name = "") => {
    return /\.(jpg|jpeg|png|webp|gif)$/i.test(name);
  };

  const isVideo = (name = "") => {
    return /\.(mp4|webm|mov|m4v)$/i.test(name);
  };

  // =========================================
  // POST STATISTICS
  // =========================================

  const publishedPosts = useMemo(() => {
    return posts.filter((post) => {
      const status = getPostStatus(post);

      return (
        status === "published" || status === "publish" || status === "public"
      );
    });
  }, [posts]);

  const draftPosts = useMemo(() => {
    return posts.filter((post) => {
      const status = getPostStatus(post);

      return status === "draft" || status === "unpublished";
    });
  }, [posts]);

  // =========================================
  // RECENT POSTS
  // =========================================

  const recentPosts = useMemo(() => {
    return [...posts]
      .sort((a, b) => {
        const dateA = new Date(a?.createdAt || a?.updatedAt || 0).getTime();

        const dateB = new Date(b?.createdAt || b?.updatedAt || 0).getTime();

        return dateB - dateA;
      })
      .slice(0, 5);
  }, [posts]);

  // =========================================
  // FILE STATISTICS
  // =========================================

  const imageFiles = files.filter((file) => isImage(getFileName(file)));

  const videoFiles = files.filter((file) => isVideo(getFileName(file)));

  const pdfFiles = files.filter((file) => /\.pdf$/i.test(getFileName(file)));

  // =========================================
  // NAVIGATION
  // =========================================

  const goTo = (path) => {
    window.location.href = path;
  };

  // =========================================
  // LOADING
  // =========================================

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="dashboard-spinner"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  // =========================================
  // UI
  // =========================================

  return (
    <div className="dashboard">
      {/* =====================================
          HERO
      ====================================== */}

      <section className="dashboard-hero">
        <div className="hero-left">
          <div className="dashboard-label">BLOGHUB CMS</div>

          <h1>
            Your content.
            <br />
            <span>Your workspace.</span>
          </h1>

          <p>
            Create, manage and organize your blog content from one powerful
            dashboard.
          </p>

          <div className="hero-actions">
            <button
              className="hero-primary"
              onClick={() => goTo("/posts/create")}
            >
              ✍️ Create New Post
            </button>

            <button className="hero-secondary" onClick={() => goTo("/posts")}>
              📚 Manage Posts
            </button>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-main-icon">✍️</div>

          <div className="floating-stat floating-one">
            <span>📝</span>

            <div>
              <strong>{posts.length}</strong>
              <small>Total Posts</small>
            </div>
          </div>

          <div className="floating-stat floating-two">
            <span>🟢</span>

            <div>
              <strong>{publishedPosts.length}</strong>
              <small>Published</small>
            </div>
          </div>

          <div className="floating-stat floating-three">
            <span>📁</span>

            <div>
              <strong>{files.length}</strong>
              <small>Media Files</small>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          BLOG STATISTICS
      ====================================== */}

      <section className="stats-grid">
        <div className="dashboard-stat">
          <div className="stat-top">
            <div className="stat-icon purple">📝</div>

            <span className="stat-arrow">→</span>
          </div>

          <span className="stat-title">Total Posts</span>

          <strong className="stat-number">{posts.length}</strong>

          <span className="stat-description">All blog posts</span>
        </div>

        <div className="dashboard-stat">
          <div className="stat-top">
            <div className="stat-icon green">🟢</div>

            <span className="stat-arrow">→</span>
          </div>

          <span className="stat-title">Published</span>

          <strong className="stat-number">{publishedPosts.length}</strong>

          <span className="stat-description">Live on your blog</span>
        </div>

        <div className="dashboard-stat">
          <div className="stat-top">
            <div className="stat-icon orange">📝</div>

            <span className="stat-arrow">→</span>
          </div>

          <span className="stat-title">Drafts</span>

          <strong className="stat-number">{draftPosts.length}</strong>

          <span className="stat-description">Waiting to publish</span>
        </div>

        <div className="dashboard-stat">
          <div className="stat-top">
            <div className="stat-icon blue">👥</div>

            <span className="stat-arrow">→</span>
          </div>

          <span className="stat-title">Authors</span>

          <strong className="stat-number">{authors.length}</strong>

          <span className="stat-description">Content creators</span>
        </div>

        <div className="dashboard-stat">
          <div className="stat-top">
            <div className="stat-icon pink">🏷️</div>

            <span className="stat-arrow">→</span>
          </div>

          <span className="stat-title">Categories</span>

          <strong className="stat-number">{categories.length}</strong>

          <span className="stat-description">Content categories</span>
        </div>

        <div className="dashboard-stat">
          <div className="stat-top">
            <div className="stat-icon cyan">📁</div>

            <span className="stat-arrow">→</span>
          </div>

          <span className="stat-title">Media</span>

          <strong className="stat-number">{files.length}</strong>

          <span className="stat-description">Images, videos & files</span>
        </div>
      </section>

      {/* =====================================
          MAIN DASHBOARD GRID
      ====================================== */}

      <section className="dashboard-main-grid">
        {/* ===================================
            RECENT POSTS
        ==================================== */}

        <div className="posts-panel">
          <div className="panel-heading">
            <div>
              <span className="panel-label">CONTENT</span>

              <h2>Recent Posts</h2>
            </div>

            <button onClick={() => goTo("/posts")}>View all →</button>
          </div>

          {recentPosts.length === 0 ? (
            <div className="empty-posts">
              <div className="empty-icon">📝</div>

              <h3>No posts yet</h3>

              <p>Start creating your first blog post.</p>

              <button onClick={() => goTo("/posts/create")}>Create Post</button>
            </div>
          ) : (
            <div className="posts-list">
              {recentPosts.map((post, index) => {
                const id = getPostId(post);
                const title = getPostTitle(post);
                const image = getPostImage(post);
                const status = getPostStatus(post);

                return (
                  <div
                    className="post-row"
                    key={id || `${title}-${index}`}
                    onClick={() => id && goTo(`/posts/${id}`)}
                  >
                    <div className="post-thumbnail">
                      {image ? (
                        <img src={image} alt={title} />
                      ) : (
                        <div className="post-placeholder">📝</div>
                      )}
                    </div>

                    <div className="post-details">
                      <h3 title={title}>{title}</h3>

                      <div className="post-meta">
                        <span>👤 {getAuthorName(post)}</span>

                        <span>🏷️ {getCategoryName(post)}</span>

                        <span>{getPostDate(post)}</span>
                      </div>
                    </div>

                    <div className="post-status">
                      <span
                        className={
                          status === "published" ||
                          status === "publish" ||
                          status === "public"
                            ? "status published"
                            : "status draft"
                        }
                      >
                        {status === "published" ||
                        status === "publish" ||
                        status === "public"
                          ? "Published"
                          : "Draft"}
                      </span>

                      <span className="post-arrow">→</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* ===================================
            QUICK ACTIONS
        ==================================== */}

        <div className="actions-panel">
          <div className="panel-heading">
            <div>
              <span className="panel-label">SHORTCUTS</span>

              <h2>Quick Actions</h2>
            </div>
          </div>

          <div className="actions-list">
            <button onClick={() => goTo("/posts/create")}>
              <span className="action-icon purple">✍️</span>

              <div>
                <strong>Create New Post</strong>

                <small>Write and publish content</small>
              </div>

              <span className="action-arrow">→</span>
            </button>

            <button onClick={() => goTo("/posts")}>
              <span className="action-icon blue">📚</span>

              <div>
                <strong>Manage Posts</strong>

                <small>Edit, delete and view posts</small>
              </div>

              <span className="action-arrow">→</span>
            </button>

            <button onClick={() => goTo("/files")}>
              <span className="action-icon green">📁</span>

              <div>
                <strong>Media Library</strong>

                <small>Manage images and videos</small>
              </div>

              <span className="action-arrow">→</span>
            </button>

            <button onClick={() => goTo("/posts")}>
              <span className="action-icon orange">🏷️</span>

              <div>
                <strong>Explore Content</strong>

                <small>Browse your blog content</small>
              </div>

              <span className="action-arrow">→</span>
            </button>
          </div>
        </div>
      </section>

      {/* =====================================
          CONTENT OVERVIEW
      ====================================== */}

      <section className="overview-section">
        <div className="overview-card">
          <div className="overview-heading">
            <div>
              <span className="panel-label">CONTENT OVERVIEW</span>

              <h2>Publishing Status</h2>
            </div>

            <span className="overview-total">{posts.length} posts</span>
          </div>

          <div className="progress-wrapper">
            <div className="progress-label">
              <span>Published</span>

              <strong>{publishedPosts.length}</strong>
            </div>

            <div className="progress-bar">
              <div
                className="progress-published"
                style={{
                  width:
                    posts.length > 0
                      ? `${(publishedPosts.length / posts.length) * 100}%`
                      : "0%",
                }}
              />
            </div>
          </div>

          <div className="progress-wrapper">
            <div className="progress-label">
              <span>Drafts</span>

              <strong>{draftPosts.length}</strong>
            </div>

            <div className="progress-bar">
              <div
                className="progress-draft"
                style={{
                  width:
                    posts.length > 0
                      ? `${(draftPosts.length / posts.length) * 100}%`
                      : "0%",
                }}
              />
            </div>
          </div>
        </div>

        {/* MEDIA OVERVIEW */}

        <div className="overview-card">
          <div className="overview-heading">
            <div>
              <span className="panel-label">MEDIA LIBRARY</span>

              <h2>Your Media</h2>
            </div>

            <button className="small-link" onClick={() => goTo("/files")}>
              Open →
            </button>
          </div>

          <div className="media-overview">
            <div className="media-item">
              <span>🖼️</span>
              <strong>{imageFiles.length}</strong>
              <small>Images</small>
            </div>

            <div className="media-item">
              <span>🎬</span>
              <strong>{videoFiles.length}</strong>
              <small>Videos</small>
            </div>

            <div className="media-item">
              <span>📄</span>
              <strong>{pdfFiles.length}</strong>
              <small>Documents</small>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          FINAL CTA
      ====================================== */}

      <section className="dashboard-cta">
        <div className="cta-content">
          <span className="cta-sparkle">✨</span>

          <div>
            <h2>Ready to publish something great?</h2>

            <p>Turn your ideas into your next blog post.</p>
          </div>
        </div>

        <button onClick={() => goTo("/posts/create")}>Start Writing →</button>
      </section>
    </div>
  );
}
