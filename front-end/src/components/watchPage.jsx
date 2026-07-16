import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Navbar from "./navbar.jsx";
import axios from "axios";
import VideoPlayer from "./videoPlayer.jsx";
import "./watchPage.css";
import { formatTimeAgo } from "../../calcDate.js";
import { generateAvatarText } from "../../generateAvatar.js";


export default function WatchPage() {
  const { id } = useParams();
  const [video, setVideo] = useState(null);

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const res = await axios.get(`/api/videos/${id}`);
        setVideo(res.data);
        
      } catch (error) {
        console.error("Error fetching video", error);
      
      }
    };
    fetchVideo();
  }, [id]);

  console.log("Current Video State:", video);

  if (!video) return <div className="loading">Loading...</div>;

 

  return (
    <>
    <Navbar/>
    <div className="watch-page-wrapper">
      <div className="watch-container">
        
        {/* Main Left Column */}
        <div className="primary-column">
          <div className="player-wrapper">
            {/* The terminal header above the player */}
            <div className="player-header">
            </div>
            <VideoPlayer videoUrl={video.videoUrl} style={{ width: "100%", height: "100%" }} />
          </div>

          <h1 className="watch-title">{video.title}</h1>
          <p className="watch-meta">{video.views} views • {formatTimeAgo(video.timestamp)}</p>

          <div className="channel-action-bar">
            <div className="channel-info">
              <div className="channel-avatar">{generateAvatarText(video.owner?.username)}</div>
              <div className="channel-details">
                <span className="channel-name">{video.owner?.username}</span>
                <span className="channel-subs">{video.owner?.subscribers } subscribers</span>
              </div>
            </div>

            <div className="action-buttons">
              <button className="btn-action">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg>
                {video.likes || "1,204"}
              </button>
              <button className="btn-action">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-2"></path></svg>
              </button>
              <button className="btn-action">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
                Share
              </button>
              <button className="btn-subscribe">Subscribe</button>
            </div>
          </div>

          <div className="description-box">
            <p className="description-label">description</p>
            <p className="description-text">{video.description}</p>
          </div>

          <div className="comments-section">
            <h3 className="comments-header">Comments (2)</h3>
            <div className="comment-input-area">
              <div className="current-user-avatar">JC</div>
              <input type="text" className="comment-input" placeholder="type a comment" />
              <button className="btn-post">Post</button>
            </div>
          </div>
        </div>

       
      </div>
    </div>
    </>
  );
}