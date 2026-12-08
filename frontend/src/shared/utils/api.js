const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// ================================
// POSTS
// ================================

// GET ALL POSTS
export const getPosts = async (filterParams = {}) => {
  const queryParams = new URLSearchParams();

  Object.entries(filterParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      queryParams.append(key, value);
    }
  });

  const queryString = queryParams.toString();
  const url = queryString
    ? `${API_URL}/posts?${queryString}`
    : `${API_URL}/posts`;

  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch posts");
  }

  return data;
};

// CREATE POST
export const createPost = async (postData) => {
  const response = await fetch(`${API_URL}/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(postData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create post");
  }

  return data;
};

// UPDATE POST
export const updatePost = async (postId, updateData) => {
  const response = await fetch(`${API_URL}/posts/${postId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updateData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update post");
  }

  return data;
};

// DELETE POST
export const deletePost = async (postId) => {
  const response = await fetch(`${API_URL}/posts/${postId}`, {
    method: "DELETE",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete post");
  }

  return data;
};

// GET SINGLE POST
export const getPostById = async (postId) => {
  const response = await fetch(`${API_URL}/posts/${postId}`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch post");
  }

  return data;
};

// ================================
// AUTHENTICATION
// ================================

// LOGIN
export const loginUser = async (credentials) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Login failed");
  }

  return data;
};

// REGISTER
export const registerUser = async (userData) => {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Registration failed");
  }

  return data;
};

// GET CURRENT USER
export const getCurrentUser = async (token) => {
  const response = await fetch(`${API_URL}/auth/me`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Authentication failed");
  }

  return data;
};

// ================================
// AUTHORS
// ================================

export const getAuthors = async () => {
  const response = await fetch(`${API_URL}/authors`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch authors");
  }

  return data;
};

// ================================
// CATEGORIES
// ================================

export const getCategories = async () => {
  const response = await fetch(`${API_URL}/categories`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch categories");
  }

  return data;
};

// ================================
// FAVOURITES
// ================================

// ADD FAVOURITE
export const addFavourite = async (postId, token) => {
  const response = await fetch(`${API_URL}/favourites/${postId}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to add favourite");
  }

  return data;
};

// REMOVE FAVOURITE
export const removeFavourite = async (postId, token) => {
  const response = await fetch(`${API_URL}/favourites/${postId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to remove favourite");
  }

  return data;
};

// GET MY FAVOURITES
export const getMyFavourites = async (token) => {
  const response = await fetch(`${API_URL}/favourites/my`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch favourites");
  }

  return data;
};

// ================================
// FILES / MEDIA
// ================================

// UPLOAD SINGLE FILE
export const uploadFile = async (file, token) => {
  if (!file) {
    throw new Error("No file provided");
  }

  const url =
    `${API_URL}/files/upload` + `?filename=${encodeURIComponent(file.name)}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": file.type || "application/octet-stream",
    },
    body: file,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to upload file");
  }

  return data;
};

// UPLOAD MULTIPLE FILES
export const uploadFiles = async (files, token) => {
  if (!files || files.length === 0) {
    throw new Error("No files provided");
  }

  const fileArray = Array.from(files);

  const uploadedFiles = [];

  for (const file of fileArray) {
    const result = await uploadFile(file, token);
    uploadedFiles.push(result);
  }

  return uploadedFiles;
};

// GET MY FILES
export const getMyFiles = async (token) => {
  const response = await fetch(`${API_URL}/files/my`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch files");
  }

  return data;
};

// DELETE FILE
export const deleteFile = async (fileId, token) => {
  const response = await fetch(`${API_URL}/files/${fileId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to remove file");
  }

  return data;
};
