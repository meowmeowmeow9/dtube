import "./video.css";
import VideoCard from "./videocard.jsx";
import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";


const VideoViewer = () => {
  const [videoData, setVideoData] = useState(null);

  useEffect(() => {
    const fetchVideo = async () => {
      const res = await axios.get(`/api/videos/`);
      setVideoData(res.data);
    };
    fetchVideo();
  }, []);

  if (!videoData) return <div>Loading...</div>;

  return (
    videoData.map( data => {return <Link to={`/watch/${data._id}`} key={data._id}><VideoCard title={data.title} channelName={data.owner.username} views={data.views} timestamp={data.timestamp}/> </Link>})
  );
};


export default VideoViewer;