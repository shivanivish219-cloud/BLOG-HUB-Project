import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import AllPosts from "./features/posts/pages/AllPosts";
import CreatePost from "./features/posts/pages/CreatePost";
import EditPost from "./features/posts/pages/EditPost";
import PostDetail from "./features/posts/pages/PostDetail";

import Login from "./features/auth/pages/Login";
import Signup from "./features/auth/pages/Signup";

import FileManager from "./features/files/pages/FileManager";
import "./App.css";

export default function App() {
  return (
    <Router>
      <div className="app">
        {/* Header / Navigation */}
        <header className="app-header">
          <div className="header-container">
            <Link to="/" className="logo">
              🎯 BlogHub CMS
            </Link>

            <nav className="nav-menu">
              <Link to="/">Home</Link>

              <Link to="/posts">Posts</Link>

              <Link to="/posts/create" className="btn-create">
                ✍️ New Post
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

        {/* Main Content */}
        <main className="app-main">
          <Routes>
            {/* Homepage */}
            <Route path="/" element={<AllPosts />} />

            {/* All Posts */}
            <Route path="/posts" element={<AllPosts />} />

            {/* Create Post */}
            <Route path="/posts/create" element={<CreatePost />} />

            {/* Post Detail */}
            <Route path="/posts/:id" element={<PostDetail />} />

            {/* Edit Post */}
            <Route path="/posts/edit/:id" element={<EditPost />} />

            <Route path="/login" element={<Login />} />

            <Route path="/signup" element={<Signup />} />

            <Route path="/files" element={<FileManager />} />
            {/* 404 */}
            <Route
              path="*"
              element={
                <div
                  style={{
                    textAlign: "center",
                    padding: "40px",
                  }}
                >
                  <h2>404 - Page Not Found</h2>

                  <Link to="/" className="btn">
                    ← Go Home
                  </Link>
                </div>
              }
            />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="app-footer">
          <p>&copy; 2024 BlogHub CMS. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}
