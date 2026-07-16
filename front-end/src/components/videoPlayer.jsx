import { useRef, useState } from "react";
import "./videoPlayer.css";

export default function VideoPlayer({ videoUrl }) {
  const [progress, setProgress] = useState(0);
  const [playPause, setplayPause] = useState(" ▶");
  const videoRef = useRef(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setplayPause("⏸");
      } else {
        videoRef.current.pause();
        setplayPause("▶");
      }
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setProgress((videoRef.current.currentTime / videoRef.current.duration) * 100);
      if((videoRef.current.currentTime / videoRef.current.duration) == 1){
        setplayPause("▶");
      }
    }
  };

  const handleSeek = (e) => {
    if (videoRef.current) {
      videoRef.current.currentTime = (e.target.value / 100) * videoRef.current.duration;
    }
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return "0:00";
    let minutes = Math.floor(seconds / 60);
    let sec = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${sec}`;
  };

  return (
    <div className="custom-video-wrapper">
      <video 
        className="video-element"
        ref={videoRef} 
        src={videoUrl} 
        onTimeUpdate={handleTimeUpdate}
        onClick={togglePlay}
      />
      <div className="video-controls">
        <button className="play-pause-btn" onClick={togglePlay}>{playPause}</button>
        <input 
          className="progress-slider"
          type="range" 
          min="0" 
          max="100" 
          value={progress || 0} 
          onChange={handleSeek} 
        />
        <span className="time-text">
          {formatTime(videoRef.current?.currentTime)} / {formatTime(videoRef.current?.duration)}
        </span>
      </div>
    </div>
  );
}