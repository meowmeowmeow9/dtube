import './video.css';

export default function VideoCard({ title, channelName, views, timestamp}) {
  return (
    <div className="video-container">
      <div className="video">
        <div className="thumbnail"></div>
        <div className="meta-data">
          <div className="channel-pfp"></div>
          <div className="text-stuff">
            <div className="title">{title}</div>
            <div className="channel-name">{channelName}</div>
            <div className="stats">
              <div className="views">{views} views</div>
              <div className="timestamp">{timestamp}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}