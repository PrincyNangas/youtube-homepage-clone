import VideoCard from "./VideoCard";
import videos from "./Videos";
import "./VideoGrid.css";

const VideoGrid = () => {
  return (
    <div className="video-grid">
      {videos.map((video) => (
        <VideoCard
          key={video.id}
          video={video}
        />
      ))}
    </div>
  );
};

export default VideoGrid;