import { useEffect, useRef, useState } from "react";

import { Link } from "react-router-dom";

import { deleteFile, getMyFiles, uploadFile } from "../../shared/utils/api";

import "./MyFiles.css";

const API_ORIGIN = import.meta.env.VITE_API_URL
  ? import.meta.env.VITE_API_URL.replace(/\/api\/?$/, "")
  : "http://localhost:5000";

const formatSize = (bytes) => {
  if (!bytes) {
    return "0 B";
  }

  const units = ["B", "KB", "MB", "GB"];

  const index = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1,
  );

  return `${(bytes / 1024 ** index).toFixed(index ? 1 : 0)} ${units[index]}`;
};

export default function MyFiles() {
  const inputRef = useRef(null);

  const [files, setFiles] = useState([]);

  const [loading, setLoading] = useState(true);

  const [uploading, setUploading] = useState(false);

  const [error, setError] = useState("");

  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const loadFiles = async () => {
    if (!token) {
      setFiles([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await getMyFiles(token);

      setFiles(response.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFiles();
  }, []);

  const handleUpload = async (event) => {
    const selected = Array.from(event.target.files || []);

    event.target.value = "";

    if (!selected.length) {
      return;
    }

    setError("");
    setMessage("");
    setUploading(true);

    try {
      for (const file of selected) {
        await uploadFile(file, token);
      }

      setMessage(
        `${selected.length} file${
          selected.length > 1 ? "s" : ""
        } uploaded successfully.`,
      );

      await loadFiles();
    } catch (err) {
      setError(err.message);
      await loadFiles();
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (file) => {
    const confirmed = window.confirm(`Remove "${file.originalName}"?`);

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await deleteFile(file._id, token);

      setFiles((current) => current.filter((item) => item._id !== file._id));

      setMessage("File removed successfully.");
    } catch (err) {
      setError(err.message);
    }
  };

  if (!token) {
    return (
      <div className="files-page">
        <div className="files-empty">
          <h1>📁 My Files</h1>

          <p>Login first to upload and manage your pictures and videos.</p>

          <Link to="/login" className="files-primary-btn">
            Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="files-page">
      <div className="files-header">
        <div>
          <h1>📁 My Files</h1>

          <p>Upload, preview, download or remove your pictures and videos.</p>
        </div>

        <button
          className="files-primary-btn"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
        >
          {uploading ? "Uploading..." : "⬆️ Upload Files"}
        </button>

        <input
          ref={inputRef}
          type="file"
          accept="image/*,video/*"
          multiple
          hidden
          onChange={handleUpload}
        />
      </div>

      {message && <div className="files-success">✅ {message}</div>}

      {error && <div className="files-error">❌ {error}</div>}

      {loading ? (
        <div className="files-empty">Loading your files...</div>
      ) : files.length === 0 ? (
        <div className="files-empty">
          <div className="files-empty-icon">🗂️</div>

          <h2>No files yet</h2>

          <p>Upload your first image or video.</p>
        </div>
      ) : (
        <div className="files-grid">
          {files.map((file) => {
            const src = `${API_ORIGIN}${file.url}`;

            const isVideo = file.mimeType?.startsWith("video/");

            return (
              <article className="file-card" key={file._id}>
                <div className="file-preview">
                  {isVideo ? (
                    <video src={src} controls preload="metadata" />
                  ) : (
                    <img src={src} alt={file.originalName} />
                  )}
                </div>

                <div className="file-info">
                  <strong title={file.originalName}>{file.originalName}</strong>

                  <span>
                    {isVideo ? "🎥 Video" : "🖼️ Image"}

                    {" · "}

                    {formatSize(file.size)}
                  </span>
                </div>

                <div className="file-actions">
                  <a href={src} target="_blank" rel="noreferrer">
                    👁️ Preview
                  </a>

                  <a href={src} download={file.originalName}>
                    ⬇️ Download
                  </a>

                  <button
                    className="file-delete-btn"
                    onClick={() => handleDelete(file)}
                  >
                    🗑️ Remove
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
MyFiles.css;
