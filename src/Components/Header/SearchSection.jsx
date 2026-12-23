import Icon from "../Common/Icon";
const SearchSection = () => {
  return (
  <div className="search-section">
     <div className="search-box">
        <input
          type="text"
          placeholder="Search"
        />
        <button className="search-btn" aria-label="Search">
          <Icon name="search" size={20} />
        </button>
      </div>
      <button className="mic-btn" aria-label="Search with your voice">
        <Icon name="mic" size={20} />
      </button>
    </div>
  )
}

export default SearchSection
