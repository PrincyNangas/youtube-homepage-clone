import Header from "./Components/Header/Header";
import Sidebar from "./Components/SideBar/Sidebar";
import CategoryBar from "./Components/CategoryBar/CategoryBar";
import VideoGrid from "./Components/MainContaint/VideoGrid.jsx";

function App(){
   return (
    <>
      <Header />
      <Sidebar />
      <main className="main-content">
        <CategoryBar />
        <VideoGrid />
      </main>
    </>
   )
}
export default App;