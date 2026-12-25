
import { useEffect, useState } from "react";

import Header from "./Components/Header/Header";
import Sidebar from "./Components/SideBar/Sidebar";
import CategoryBar from "./Components/CategoryBar/CategoryBar";
import VideoGrid from "./Components/MainContaint/VideoGrid.jsx";

import { getPopularVideos } from "./services/youtubeApi";

function App() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadVideos = async () => {
      try {
        setLoading(true);

        const data = await getPopularVideos();

        setVideos(data);
      } catch (error) {
        console.error(error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadVideos();
  }, []);

  return (
    <>
      <Header />
      <Sidebar />

      <main className="main-content">
        <CategoryBar />

        {loading && <p>Loading videos...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          <VideoGrid videos={videos} />
        )}
      </main>
    </>
  );
}

export default App;
