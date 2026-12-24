
import Icon from "../Common/Icon";
import "./Sidebar.css";

const Sidebar = () => {
  const sidebarData = [
    {
      title: "Primary",
      items: [
        { name: "Home", icon: "home" },
        { name: "Shorts", icon: "shorts" }
      ]
    },
    {
      title: "You",
      collapsible: true,
      items: [
        { name: "History", icon: "history" },
        { name: "Playlists", icon: "playlists" },
        { name: "Watch later", icon: "watchLater" }
      ]
    },
    {
      title: "Subscriptions",
      collapsible: true,
      items: [
        { name: "PB Short Story", icon: "profile" }
      ]
    }
  ];

  return (
    <aside className="sidebar">

      {sidebarData.map((section) => (
        <div className="sidebar-section" key={section.title}>

          {section.title !== "Primary" && (
            <h3 className="sidebar-heading">
              {section.title}
              <Icon name="chevronRight" size={18} />
            </h3>
          )}

          {section.items.map((item) => (
            <div className="sidebar-item" key={item.name}>

              <Icon name={item.icon} size={22} />

              <span>{item.name}</span>

            </div>
          ))}

        </div>
      ))}

   

    </aside>
  );
};

export default Sidebar;
