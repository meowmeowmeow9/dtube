import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Upload() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [videoUrl, setVideoUrl] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("/api/videos",{ title, description, videoUrl },{ headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } });
            navigate("/");
        } 
        catch (err) {
            if (err.response?.status === 401) {
                setError("You need to log in first");
            } 
            else {
                setError("Upload failed. Check your fields");
            }
        }
};

  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Upload video</h2>
        <input
          type="text"
          placeholder="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="text"
          placeholder="video url"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
        />
        {error && <p className="auth-error">{error}</p>}
        <button type="submit">Upload</button>
      </form>
    </div>
  );
}