import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import AllPosts from "./features/posts/pages/AllPosts";
import CreatePost from "./features/posts/pages/CreatePost";
import EditPost from "./features/posts/pages/EditPost";
import PostDetail from "./features/posts/pages/PostDetail";

import Login from "./features/auth/pages/Login";
import Signup from "./features/auth/pages/Signup";

import FileManager from "./features/files/pages/FileManager";

import Home from "./features/files/pages/Home/Home";
import HLSPlayer from "./features/files/components/HLSPlayer";
import "./App.css";

export default function App() {
  return (
    <Router>
      <div className="app">
        {/* =========================================
            HEADER / NAVIGATION
        ========================================== */}

        <header className="app-header">
          <div className="header-container">
            {/* LOGO */}
            <Link to="/" className="logo">
              🎯 BlogHub CMS
            </Link>

            {/* NAVIGATION */}
            <nav className="nav-menu">
              <Link to="/">Home</Link>

              <Link to="/posts">Posts</Link>

              <Link to="/posts/create" className="btn-create">
                ✍️ New Post
              </Link>

              <Link to="/files" className="btn-upload">
                📁 Files
              </Link>

              <Link to="/login" className="btn-login">
                Login
              </Link>

              <Link to="/signup" className="btn-signup">
                Sign Up
              </Link>
            </nav>
          </div>
        </header>

        {/* =========================================
            MAIN CONTENT
        ========================================== */}

        <main className="app-main">
          <Routes>
            {/* =====================================
                HOME
            ====================================== */}

            <Route path="/" element={<Home />} />

            {/* =====================================
                POSTS
            ====================================== */}

            <Route path="/posts" element={<AllPosts />} />

            {/* =====================================
                CREATE POST
            ====================================== */}

            <Route path="/posts/create" element={<CreatePost />} />

            {/* =====================================
                POST DETAIL
            ====================================== */}

            <Route path="/posts/:id" element={<PostDetail />} />

            {/* =====================================
                EDIT POST
            ====================================== */}

            <Route path="/posts/edit/:id" element={<EditPost />} />

            {/* =====================================
                AUTH
            ====================================== */}

            <Route path="/login" element={<Login />} />

            <Route path="/signup" element={<Signup />} />

            {/* =====================================
                FILE MANAGER
            ====================================== */}

            <Route path="/files" element={<FileManager />} />
            {/* =====================================
                404
            ====================================== */}
            <Route path="/hls-test" element={<HLSPlayer />} />
            <Route
              path="*"
              element={
                <div
                  style={{
                    textAlign: "center",
                    padding: "60px 20px",
                  }}
                >
                  <h1
                    style={{
                      fontSize: "60px",
                      margin: "0 0 10px",
                    }}
                  >
                    404
                  </h1>

                  <h2>Page Not Found</h2>

                  <p
                    style={{
                      color: "#777",
                      marginBottom: "25px",
                    }}
                  >
                    The page you're looking for doesn't exist.
                  </p>

                  <Link to="/" className="btn">
                    ← Go Home
                  </Link>
                </div>
              }
            />
          </Routes>
        </main>

        {/* =========================================
            FOOTER
        ========================================== */}

        <footer className="app-footer">
          <p>&copy; 2026 BlogHub CMS. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}
