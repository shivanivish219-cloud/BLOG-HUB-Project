import { useEffect, useRef, useState } from "react";
import { uploadFiles, getMyFiles, deleteFile } from "../../../shared/utils/api";
import "./FileManager.css";

const API_URL = "http://localhost:5000";

export default function FileManager() {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingFiles, setLoadingFiles] = useState(false);
  const [deleting, setDeleting] = useState(null);

  const fileInputRef = useRef(null);

  const token = localStorage.getItem("token");

  // ================================
  // LOAD FILES
  // ================================

  const loadFiles = async () => {
    if (!token) return;

    try {
      setLoadingFiles(true);

      const data = await getMyFiles(token);

      console.log("GET MY FILES RESPONSE:", data);

      // Backend can return:
      // { files: [...] }
      // OR directly [...]
      let fileList = [];

      if (Array.isArray(data)) {
        fileList = data;
      } else if (Array.isArray(data?.files)) {
        fileList = data.files;
      } else if (Array.isArray(data?.data)) {
        fileList = data.data;
      }

      setFiles(fileList);
    } catch (error) {
      console.error("Load files error:", error);
      alert(error.message || "Failed to load files");
    } finally {
      setLoadingFiles(false);
    }
  };

  useEffect(() => {
    loadFiles();
  }, []);

  // ================================
  // FILE SELECT
  // ================================

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);

    setSelectedFiles(files);
  };

  // ================================
  // CLEAR SELECTED FILES
  // ================================

  const handleClearSelection = () => {
    setSelectedFiles([]);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // ================================
  // UPLOAD
  // ================================

  const handleUpload = async () => {
    if (selectedFiles.length === 0) {
      alert("Please select at least one file");
      return;
    }

    if (!token) {
      alert("Please login first");
      return;
    }

    try {
      setLoading(true);

      console.log("Uploading files:", selectedFiles);

      const result = await uploadFiles(selectedFiles, token);

      console.log("UPLOAD RESPONSE:", result);

      alert("Files uploaded successfully!");

      // Clear selected files
      handleClearSelection();

      // Reload files from backend
      await loadFiles();
    } catch (error) {
      console.error("Upload error:", error);
      alert(error.message || "Failed to upload files");
    } finally {
      setLoading(false);
    }
  };

  // ================================
  // DELETE FILE
  // ================================

  const handleDelete = async (file) => {
    const fileId = file._id || file.id || file.fileId;

    if (!fileId) {
      console.error("File ID not found:", file);
      alert("File ID not found. Cannot delete this file.");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete "${getFileName(file)}"?`,
    );

    if (!confirmed) return;

    try {
      setDeleting(fileId);

      await deleteFile(fileId, token);

      alert("File deleted successfully");

      await loadFiles();
    } catch (error) {
      console.error("Delete error:", error);
      alert(error.message || "Failed to delete file");
    } finally {
      setDeleting(null);
    }
  };

  // ================================
  // FILE NAME
  // ================================

  const getFileName = (file) => {
    return (
      file.filename ||
      file.fileName ||
      file.name ||
      file.originalName ||
      "Unnamed file"
    );
  };

  // ================================
  // FILE URL
  // ================================

  const getFileUrl = (file) => {
    const filePath =
      file.url || file.path || file.fileUrl || file.location || file.src;

    if (!filePath) {
      return "";
    }

    // Already a complete URL
    if (filePath.startsWith("http://") || filePath.startsWith("https://")) {
      return filePath;
    }

    // Make sure slash exists
    if (filePath.startsWith("/")) {
      return `${API_URL}${filePath}`;
    }

    return `${API_URL}/${filePath}`;
  };

  // ================================
  // FILE TYPE
  // ================================

  const isImage = (filename = "") => {
    return /\.(jpg|jpeg|png|webp|gif)$/i.test(filename);
  };

  const isPdf = (filename = "") => {
    return /\.pdf$/i.test(filename);
  };
  const isVideo = (filename = "") => {
    return /\.(mp4|webm|mov|m4v|avi|mkv)$/i.test(filename);
  };

  // ================================
  // RENDER
  // ================================

  return (
    <div className="file-manager">
      {/* HEADER */}
      <div className="file-manager-header">
        <div>
          <h1>📁 My Files</h1>

          <p>
            {files.length} file{files.length !== 1 ? "s" : ""}
          </p>
        </div>

        <button
          type="button"
          className="refresh-btn"
          onClick={loadFiles}
          disabled={loadingFiles}
        >
          {loadingFiles ? "Refreshing..." : "🔄 Refresh"}
        </button>
      </div>

      {/* ================================
          UPLOAD BOX
      ================================= */}

      <div className="upload-box">
        <input
          ref={fileInputRef}
          id="fileInput"
          type="file"
          multiple
          accept=".jpg,.jpeg,.png,.webp,.gif,.pdf,.mp4,.webm,.mov,.m4v"
          onChange={handleFileChange}
        />

        {/* SELECTED FILES */}
        {selectedFiles.length > 0 && (
          <div className="selected-files">
            <div className="selected-header">
              <strong>
                {selectedFiles.length} file
                {selectedFiles.length !== 1 ? "s" : ""} selected
              </strong>

              <button
                type="button"
                className="clear-btn"
                onClick={handleClearSelection}
                disabled={loading}
              >
                ✕ Clear
              </button>
            </div>

            <div className="selected-list">
              {selectedFiles.map((file, index) => (
                <div className="selected-file" key={`${file.name}-${index}`}>
                  📄 {file.name}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* UPLOAD BUTTON */}
        <button
          type="button"
          onClick={handleUpload}
          disabled={loading || selectedFiles.length === 0}
          className="upload-btn"
        >
          {loading ? "⏳ Uploading..." : "⬆️ Upload Files"}
        </button>
      </div>

      {/* ================================
          FILE LIST
      ================================= */}

      <div className="files-section">
        <h2>Uploaded Files</h2>

        {loadingFiles ? (
          <div className="empty-state">
            <p>⏳ Loading files...</p>
          </div>
        ) : files.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📂</div>

            <h3>No files uploaded yet</h3>

            <p>
              Select images or PDF files above and click
              <strong> Upload Files</strong>.
            </p>
          </div>
        ) : (
          <div className="files-grid">
            {files.map((file, index) => {
              const fileName = getFileName(file);
              const fileUrl = getFileUrl(file);
              const fileId =
                file._id || file.id || file.fileId || `${fileName}-${index}`;

              return (
                <div className="file-card" key={fileId}>
                  {/* PREVIEW */}
                  <div className="preview-container">
                    {/* {fileUrl && isImage(fileName) ? (
                      <img
                        src={fileUrl}
                        alt={fileName}
                        className="file-preview"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      /> */}

                    {fileUrl && isImage(fileName) ? (
                      <img
                        src={fileUrl}
                        alt={fileName}
                        className="file-preview"
                      />
                    ) : fileUrl && isVideo(fileName) ? (
                      <video
                        src={fileUrl}
                        className="file-preview"
                        controls
                        preload="metadata"
                      />
                    ) : isPdf(fileName) ? (
                      <div className="pdf-preview">
                        <span>📄</span>
                        <strong>PDF</strong>
                      </div>
                    ) : (
                      <div className="file-icon">📁</div>
                    )}
                  </div>

                  {/* FILE NAME */}
                  <div className="file-info">
                    <p className="file-name" title={fileName}>
                      {fileName}
                    </p>
                  </div>

                  {/* ACTIONS */}
                  <div className="file-actions">
                    {fileUrl && (
                      <>
                        <a
                          href={fileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="preview-btn"
                        >
                          👁️ Preview
                        </a>

                        <a
                          href={fileUrl}
                          download={fileName}
                          className="download-btn"
                        >
                          ⬇️ Download
                        </a>
                      </>
                    )}

                    {/* DELETE */}
                    {(file._id || file.id || file.fileId) && (
                      <button
                        type="button"
                        className="delete-btn"
                        onClick={() => handleDelete(file)}
                        disabled={deleting === fileId}
                      >
                        {deleting === fileId ? "Deleting..." : "🗑️ Delete"}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
