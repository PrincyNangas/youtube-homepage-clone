const VideoCard = ({ video }) => {
  return (
    <div className="video-card">
      <img
        src={video.thumbnail}
        alt={video.title}
        className="video-thumbnail"
        onError={(event) => {
          event.currentTarget.onerror = null;
          event.currentTarget.src = "/thumbnail.jpg";
        }}
      />

      <div className="video-info">
        <img
          src={video.channelImage}
          alt={video.channel}
          className="channel-image"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = "/profile.jpg";
          }}
        />

        <div className="video-details">
          <h3>{video.title}</h3>
          <p>{video.channel}</p>
          <p>{video.views} • {video.uploadTime}</p>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;