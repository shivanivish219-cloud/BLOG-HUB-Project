import { useEffect, useState } from "react";
import { uploadFiles, getMyFiles } from "../../../shared/utils/api";
import "./FileManager.css";

const API_URL = "http://localhost:5000";

export default function FileManager() {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  const loadFiles = async () => {
    try {
      const data = await getMyFiles(token);
      setFiles(data.files || []);
    } catch (error) {
      alert(error.message);
    }
  };

  useEffect(() => {
    if (token) {
      loadFiles();
    }
  }, [token]);

  const handleFileChange = (e) => {
    setSelectedFiles(Array.from(e.target.files));
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) {
      alert("Please select at least one file");
      return;
    }

    try {
      setLoading(true);

      await uploadFiles(selectedFiles, token);

      alert("Files uploaded successfully");

      setSelectedFiles([]);

      document.getElementById("fileInput").value = "";

      await loadFiles();
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const getFileUrl = (file) => {
    return `${API_URL}${file.url}`;
  };

  const isImage = (filename) => {
    return /\.(jpg|jpeg|png|webp)$/i.test(filename);
  };

  const isPdf = (filename) => {
    return /\.pdf$/i.test(filename);
  };

  return (
    <div className="file-manager">
      <h1>📁 My Files</h1>

      {/* UPLOAD */}
      <div className="upload-box">
        <input
          id="fileInput"
          type="file"
          multiple
          accept=".jpg,.jpeg,.png,.webp,.pdf"
          onChange={handleFileChange}
        />

        {selectedFiles.length > 0 && (
          <p>{selectedFiles.length} file(s) selected</p>
        )}

        <button onClick={handleUpload} disabled={loading}>
          {loading ? "Uploading..." : "Upload Files"}
        </button>
      </div>

      {/* FILE LIST */}
      <div className="files-grid">
        {files.length === 0 ? (
          <p>No files uploaded yet.</p>
        ) : (
          files.map((file) => {
            const fileUrl = getFileUrl(file);

            return (
              <div className="file-card" key={file.filename}>
                {/* PREVIEW */}
                {isImage(file.filename) ? (
                  <img
                    src={fileUrl}
                    alt={file.filename}
                    className="file-preview"
                  />
                ) : isPdf(file.filename) ? (
                  <div className="pdf-preview">📄 PDF</div>
                ) : (
                  <div className="file-icon">📁</div>
                )}

                <p className="file-name">{file.filename}</p>

                <div className="file-actions">
                  {/* PREVIEW */}
                  <a href={fileUrl} target="_blank" rel="noreferrer">
                    👁️ Preview
                  </a>

                  {/* DOWNLOAD */}
                  <a href={fileUrl} download>
                    ⬇️ Download
                  </a>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
