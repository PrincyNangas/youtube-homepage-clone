import Button from "../Common/Button";
import "./CategoryBar.css";
const CategoryBar = () => {
    const categories = [
  { id: 1, text: "All" },
  { id: 2, text: "Music" },
  { id: 3, text: "Gaming" },
  { id: 4, text: "News" },
  { id: 5, text: "Live" },
  { id: 6, text: "Cricket" },
  { id: 7, text: "Comedy" },
  { id: 8, text: "Recently uploaded" },
  { id: 9, text: "Watched" },
  { id: 11, text: "Arijit Singh" },
  { id: 12, text: "triggerd Insan" },
  { id: 13, text: "Dimple Malhan" },
  { id: 14, text: "Rimjim" },
  { id: 15, text: "other interesting context" },
  { id: 16, text: "jio" },
];
 return (
    <div className="category-bar">
      {categories.map((item) => (
        <Button
          key={item.id}
          text={item.text}
          className="category-btn"
        />
      ))}
    </div>
  )
}

export default CategoryBar
