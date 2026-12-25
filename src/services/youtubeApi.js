
const BASE_URL = "https://www.googleapis.com/youtube/v3";

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

// Format view count
const formatViews = (views) => {
  const count = Number(views);

  if (count >= 1000000) {
    return (count / 1000000).toFixed(1) + "M views";
  }

  if (count >= 1000) {
    return (count / 1000).toFixed(1) + "K views";
  }

  return count + " views";
};

// Fetch popular videos
export const getPopularVideos = async () => {
  const response = await fetch(
    `${BASE_URL}/videos?part=snippet,statistics&chart=mostPopular&regionCode=IN&maxResults=20&key=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch videos");
  }

  const data = await response.json();

  // Get channel IDs
  const channelIds = [
    ...new Set(data.items.map(video => video.snippet.channelId))
  ];

  // Fetch channel profile images
  const channelResponse = await fetch(
    `${BASE_URL}/channels?part=snippet&id=${channelIds.join(",")}&key=${API_KEY}`
  );

  if (!channelResponse.ok) {
    throw new Error("Failed to fetch channel details");
  }

  const channelData = await channelResponse.json();

  const channelImages = {};

  channelData.items.forEach(channel => {
    channelImages[channel.id] =
      channel.snippet.thumbnails?.default?.url || "/profile.jpg";
  });

  // Convert API data into your VideoCard format
  return data.items.map(video => ({
    id: video.id,
    thumbnail:
      video.snippet.thumbnails?.high?.url ||
      video.snippet.thumbnails?.medium?.url,
    title: video.snippet.title,
    channel: video.snippet.channelTitle,
    channelImage: channelImages[video.snippet.channelId],
    views: formatViews(video.statistics?.viewCount || 0),
    uploadTime: new Date(
      video.snippet.publishedAt
    ).toLocaleDateString()
  }));
};
